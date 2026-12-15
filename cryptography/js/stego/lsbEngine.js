/**
 * SecureStego - LSB Steganography Engine
 * Embeds and extracts encrypted binary payloads into/from digital image pixels
 * using Least Significant Bit (LSB) steganography across RGB color channels.
 * 
 * Alpha channel is strictly preserved at 255 to prevent browser premultiplication distortion.
 */

export const StegoEngine = {
  // Protocol Header Constants
  MAGIC: new Uint8Array([0x53, 0x54, 0x45, 0x47]), // 'STEG'
  VERSION: 0x01,
  HEADER_SIZE: 37, // 4 (magic) + 1 (version) + 16 (salt) + 12 (iv) + 4 (length)

  /**
   * Calculate maximum data capacity of an image in bytes.
   * Each pixel provides 3 bits (1 in R, 1 in G, 1 in B).
   * @param {number} width - Image width in pixels
   * @param {number} height - Image height in pixels
   * @returns {{totalBits: number, totalBytes: number, usableBytes: number, maxCharacters: number}}
   */
  calculateCapacity(width, height) {
    const totalPixels = width * height;
    const totalBits = totalPixels * 3; // R, G, B channels
    const totalBytes = Math.floor(totalBits / 8);
    const usableBytes = Math.max(0, totalBytes - this.HEADER_SIZE);
    // Approximate characters (AES-GCM adds 16 bytes auth tag + ~1 byte overhead)
    const maxCharacters = Math.max(0, usableBytes - 16);

    return {
      totalPixels,
      totalBits,
      totalBytes,
      usableBytes,
      maxCharacters
    };
  },

  /**
   * Serialize header and ciphertext into a single binary payload.
   * @param {Uint8Array} salt - 16-byte PBKDF2 salt
   * @param {Uint8Array} iv - 12-byte AES-GCM IV
   * @param {Uint8Array} ciphertext - Encrypted bytes (including 16-byte auth tag)
   * @returns {Uint8Array} - Complete payload byte array
   */
  assemblePayload(salt, iv, ciphertext) {
    const cipherLen = ciphertext.length;
    const totalLen = this.HEADER_SIZE + cipherLen;
    const payload = new Uint8Array(totalLen);

    // 1. Magic bytes 'STEG' (4 bytes)
    payload.set(this.MAGIC, 0);

    // 2. Version (1 byte)
    payload[4] = this.VERSION;

    // 3. Salt (16 bytes, offset 5..20)
    payload.set(salt, 5);

    // 4. IV (12 bytes, offset 21..32)
    payload.set(iv, 21);

    // 5. Ciphertext Length (4 bytes, Big-Endian, offset 33..36)
    const view = new DataView(payload.buffer);
    view.setUint32(33, cipherLen, false); // false = Big-Endian

    // 6. Ciphertext + Auth Tag (offset 37..)
    payload.set(ciphertext, 37);

    return payload;
  },

  /**
   * Embed binary payload into Canvas ImageData using LSB across RGB channels.
   * @param {ImageData} imageData - The canvas image data
   * @param {Uint8Array} payload - The complete binary payload to embed
   * @returns {{
   *   modifiedImageData: ImageData,
   *   bitsEmbedded: number,
   *   modifiedPixels: number,
   *   capacityUsedPct: number
   * }}
   */
  embedPayload(imageData, payload) {
    const { width, height, data } = imageData;
    const capacity = this.calculateCapacity(width, height);

    if (payload.length > capacity.totalBytes) {
      throw new Error(
        `Payload size (${payload.length} bytes) exceeds image carrier capacity (${capacity.totalBytes} bytes). Please use a larger image or a shorter message.`
      );
    }

    // Convert payload bytes to array of bits (MSB first)
    const totalBits = payload.length * 8;
    const bits = new Uint8Array(totalBits);
    for (let i = 0; i < payload.length; i++) {
      const byte = payload[i];
      for (let b = 7; b >= 0; b--) {
        bits[i * 8 + (7 - b)] = (byte >> b) & 1;
      }
    }

    // Embed bits into R, G, B channels of pixels
    let bitIdx = 0;
    let modifiedPixels = 0;
    const totalPixels = width * height;

    for (let p = 0; p < totalPixels && bitIdx < totalBits; p++) {
      let pixelAltered = false;
      const baseIdx = p * 4;

      // Ensure Alpha is 255 (fully opaque) to eliminate premultiplication artifacts
      data[baseIdx + 3] = 255;

      // Channel 0 = Red, Channel 1 = Green, Channel 2 = Blue
      for (let c = 0; c < 3 && bitIdx < totalBits; c++) {
        const channelIdx = baseIdx + c;
        const oldVal = data[channelIdx];
        const bit = bits[bitIdx++];
        const newVal = (oldVal & 0xFE) | bit;

        if (oldVal !== newVal) {
          pixelAltered = true;
          data[channelIdx] = newVal;
        }
      }

      if (pixelAltered) {
        modifiedPixels++;
      }
    }

    const capacityUsedPct = (payload.length / capacity.totalBytes) * 100;

    return {
      modifiedImageData: imageData,
      bitsEmbedded: totalBits,
      bytesEmbedded: payload.length,
      modifiedPixels,
      capacityUsedPct: Math.round(capacityUsedPct * 100) / 100
    };
  },

  /**
   * Quick inspection of carrier image to check if valid SecureStego header is present.
   * @param {ImageData} imageData - Canvas image data
   * @returns {{hasHeader: boolean, version: number, payloadLength: number, salt: Uint8Array|null, iv: Uint8Array|null}}
   */
  inspectHeader(imageData) {
    const { width, height, data } = imageData;
    const capacity = this.calculateCapacity(width, height);

    if (capacity.totalBytes < this.HEADER_SIZE) {
      return { hasHeader: false, error: 'Image is too small to contain a SecureStego header.' };
    }

    // Read the first 37 bytes (296 bits)
    const headerBytes = this._extractBytes(data, 0, this.HEADER_SIZE);

    // Verify magic 'STEG' [0x53, 0x54, 0x45, 0x47]
    const isMagicValid =
      headerBytes[0] === 0x53 &&
      headerBytes[1] === 0x54 &&
      headerBytes[2] === 0x45 &&
      headerBytes[3] === 0x47;

    if (!isMagicValid) {
      return { hasHeader: false, error: 'No SecureStego signature detected. The image might not contain hidden data or was saved in a lossy format (e.g. JPEG).' };
    }

    const version = headerBytes[4];
    if (version !== this.VERSION) {
      return { hasHeader: false, error: `Unsupported payload version (v${version}). Expected v${this.VERSION}.` };
    }

    const salt = headerBytes.slice(5, 21);
    const iv = headerBytes.slice(21, 33);

    const view = new DataView(headerBytes.buffer, headerBytes.byteOffset, headerBytes.byteLength);
    const payloadLength = view.getUint32(33, false); // Big-Endian length

    if (payloadLength <= 0 || (this.HEADER_SIZE + payloadLength) > capacity.totalBytes) {
      return {
        hasHeader: false,
        error: `Corrupted payload metadata: Length header (${payloadLength} bytes) exceeds carrier capacity (${capacity.totalBytes} bytes).`
      };
    }

    return {
      hasHeader: true,
      version,
      salt,
      iv,
      payloadLength,
      totalSize: this.HEADER_SIZE + payloadLength
    };
  },

  /**
   * Extract complete encrypted payload from image using LSB steganography.
   * @param {ImageData} imageData - Canvas image data from stego image
   * @returns {{salt: Uint8Array, iv: Uint8Array, ciphertext: Uint8Array, payloadLength: number}}
   */
  extractPayload(imageData) {
    const inspection = this.inspectHeader(imageData);
    if (!inspection.hasHeader) {
      throw new Error(inspection.error);
    }

    const { salt, iv, payloadLength } = inspection;
    const ciphertext = this._extractBytes(imageData.data, this.HEADER_SIZE, payloadLength);

    return {
      salt,
      iv,
      ciphertext,
      payloadLength
    };
  },

  /**
   * Internal helper: Extract N bytes from RGBA pixel data starting at byteOffset.
   * @param {Uint8ClampedArray} data - Canvas RGBA buffer
   * @param {number} byteOffset - Starting byte offset
   * @param {number} numBytes - Number of bytes to extract
   * @returns {Uint8Array}
   */
  _extractBytes(data, byteOffset, numBytes) {
    const result = new Uint8Array(numBytes);
    const startBit = byteOffset * 8;
    const totalBits = numBytes * 8;

    let currentByte = 0;
    let bitInByte = 0;
    let byteIndex = 0;

    for (let b = 0; b < totalBits; b++) {
      const bitIdx = startBit + b;
      const pixelIdx = Math.floor(bitIdx / 3);
      const channelIdx = bitIdx % 3; // 0=R, 1=G, 2=B
      const arrayIdx = pixelIdx * 4 + channelIdx;

      const bit = data[arrayIdx] & 1;
      currentByte = (currentByte << 1) | bit;
      bitInByte++;

      if (bitInByte === 8) {
        result[byteIndex++] = currentByte;
        currentByte = 0;
        bitInByte = 0;
      }
    }

    return result;
  }
};
