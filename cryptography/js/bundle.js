/**
 * SecureStego - Universal Standalone Bundle
 * Enables flawless execution via both file:/// and http:// protocols.
 * 100% Client-Side. AES-256-GCM + LSB Steganography.
 */
(function() {

// --- Begin js/components/Icons.js ---
/**
 * SecureStego - SVG Cyber Icons Library
 * Clean, lightweight, scalable SVG icons for cybersecurity, steganography, and UI controls.
 */

const Icons = {
  shield: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
    </svg>`,

  shieldCheck: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>`,

  lock: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
    </svg>`,

  unlock: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
      <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
    </svg>`,

  key: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5"/>
      <path d="m21 2-9.6 9.6"/>
      <path d="m15.5 7.5 3 3L22 7l-3-3"/>
    </svg>`,

  eye: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>`,

  eyeOff: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/>
      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/>
      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/>
      <line x1="2" x2="22" y1="2" y2="22"/>
    </svg>`,

  image: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="18" height="18" x="3" y="3" rx="2" ry="2"/>
      <circle cx="9" cy="9" r="2"/>
      <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"/>
    </svg>`,

  upload: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="17 8 12 3 7 8"/>
      <line x1="12" x2="12" y1="3" y2="15"/>
    </svg>`,

  download: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
      <polyline points="7 10 12 15 17 10"/>
      <line x1="12" x2="12" y1="15" y2="3"/>
    </svg>`,

  copy: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="14" height="14" x="8" y="8" rx="2" ry="2"/>
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>
    </svg>`,

  check: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>`,

  alertCircle: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" x2="12" y1="8" y2="12"/>
      <line x1="12" x2="12.01" y1="16" y2="16"/>
    </svg>`,

  info: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" x2="12" y1="16" y2="12"/>
      <line x1="12" x2="12.01" y1="8" y2="8"/>
    </svg>`,

  terminal: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="4 17 10 11 4 5"/>
      <line x1="12" x2="20" y1="19" y2="19"/>
    </svg>`,

  cpu: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/>
      <rect x="9" y="9" width="6" height="6"/>
      <line x1="9" x2="9" y1="1" y2="4"/>
      <line x1="15" x2="15" y1="1" y2="4"/>
      <line x1="9" x2="9" y1="20" y2="23"/>
      <line x1="15" x2="15" y1="20" y2="23"/>
      <line x1="20" x2="23" y1="9" y2="9"/>
      <line x1="20" x2="23" y1="14" y2="14"/>
      <line x1="1" x2="4" y1="9" y2="9"/>
      <line x1="1" x2="4" y1="14" y2="14"/>
    </svg>`,

  binary: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="14" y="14" width="4" height="6" rx="2"/>
      <rect x="6" y="4" width="4" height="6" rx="2"/>
      <path d="M6 20h4"/>
      <path d="M14 10h4"/>
      <path d="M6 14h2v6"/>
      <path d="M14 4h2v6"/>
    </svg>`,

  refresh: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/>
      <path d="M3 3v5h5"/>
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/>
      <path d="M16 21h5v-5"/>
    </svg>`,

  arrowRight: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="5" x2="19" y1="12" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>`,

  arrowDown: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="12" x2="12" y1="5" y2="19"/>
      <polyline points="19 12 12 19 5 12"/>
    </svg>`,

  sun: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="4"/>
      <path d="M12 2v2"/>
      <path d="M12 20v2"/>
      <path d="m4.93 4.93 1.41 1.41"/>
      <path d="m17.66 17.66 1.41 1.41"/>
      <path d="M2 12h2"/>
      <path d="M20 12h2"/>
      <path d="m6.34 17.66-1.41 1.41"/>
      <path d="m19.07 4.93-1.41 1.41"/>
    </svg>`,

  moon: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>
    </svg>`,

  zap: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
    </svg>`,

  layers: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2"/>
      <polyline points="2 17 12 22 22 17"/>
      <polyline points="2 12 12 17 22 12"/>
    </svg>`,

  sliders: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" x2="4" y1="21" y2="14"/>
      <line x1="4" x2="4" y1="10" y2="3"/>
      <line x1="12" x2="12" y1="21" y2="12"/>
      <line x1="12" x2="12" y1="8" y2="3"/>
      <line x1="20" x2="20" y1="21" y2="16"/>
      <line x1="20" x2="20" y1="12" y2="3"/>
      <line x1="1" x2="7" y1="14" y2="14"/>
      <line x1="9" x2="15" y1="8" y2="8"/>
      <line x1="17" x2="23" y1="16" y2="16"/>
    </svg>`,

  menu: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="4" x2="20" y1="12" y2="12"/>
      <line x1="4" x2="20" y1="6" y2="6"/>
      <line x1="4" x2="20" y1="18" y2="18"/>
    </svg>`,

  close: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="18" x2="6" y1="6" y2="18"/>
      <line x1="6" x2="18" y1="6" y2="18"/>
    </svg>`,

  mail: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
    </svg>`,

  sparkles: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
      <path d="M5 3v4"/>
      <path d="M19 17v4"/>
      <path d="M3 5h4"/>
      <path d="M17 19h4"/>
    </svg>`,

  send: (cls = "w-5 h-5") => `
    <svg class="${cls}" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <line x1="22" x2="11" y1="2" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>`
};
// --- End js/components/Icons.js ---


// --- Begin js/crypto/aesEngine.js ---
/**
 * SecureStego - Cryptographic Engine
 * Implements military-grade AES-256-GCM authenticated encryption and PBKDF2 key derivation
 * using the native Web Crypto API (window.crypto.subtle).
 * 
 * Zero external dependencies. Zero network transmission. 100% Client-Side.
 */

const CryptoEngine = {
  // Constants
  PBKDF2_ITERATIONS: 100000,
  SALT_BYTES: 16,     // 128-bit salt
  IV_BYTES: 12,       // 96-bit IV (optimal for AES-GCM)
  TAG_LENGTH_BITS: 128, // 128-bit authentication tag

  /**
   * Derive a 256-bit AES-GCM CryptoKey from a user password and cryptographic salt using PBKDF2.
   * @param {string} password - The user's secret passphrase
   * @param {Uint8Array} salt - 16-byte cryptographically secure random salt
   * @returns {Promise<CryptoKey>} - Derived 256-bit AES-GCM key
   */
  async deriveKey(password, salt) {
    if (!password || typeof password !== 'string') {
      throw new Error('Password must be a non-empty string.');
    }
    if (!salt || salt.byteLength !== this.SALT_BYTES) {
      throw new Error(`Salt must be a Uint8Array of exactly ${this.SALT_BYTES} bytes.`);
    }

    const encoder = new TextEncoder();
    const passwordBuffer = encoder.encode(password);

    // Import base password material
    const baseKey = await window.crypto.subtle.importKey(
      'raw',
      passwordBuffer,
      { name: 'PBKDF2' },
      false,
      ['deriveKey']
    );

    // Derive AES-GCM 256-bit key using PBKDF2 with SHA-256 and 100,000 iterations
    return window.crypto.subtle.deriveKey(
      {
        name: 'PBKDF2',
        salt: salt,
        iterations: this.PBKDF2_ITERATIONS,
        hash: 'SHA-256'
      },
      baseKey,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt', 'decrypt']
    );
  },

  /**
   * Encrypt plaintext string using AES-256-GCM with a fresh random salt and IV.
   * @param {string} plaintext - The secret message to encrypt
   * @param {string} password - The user's encryption password
   * @returns {Promise<{salt: Uint8Array, iv: Uint8Array, ciphertext: Uint8Array, tagLength: number}>}
   */
  async encrypt(plaintext, password) {
    if (typeof plaintext !== 'string' || plaintext.length === 0) {
      throw new Error('Secret message cannot be empty.');
    }
    if (!password || password.length < 1) {
      throw new Error('Password is required for encryption.');
    }

    // 1. Generate cryptographically secure random salt and IV
    const salt = window.crypto.getRandomValues(new Uint8Array(this.SALT_BYTES));
    const iv = window.crypto.getRandomValues(new Uint8Array(this.IV_BYTES));

    // 2. Derive key from password and salt
    const key = await this.deriveKey(password, salt);

    // 3. Encode plaintext into UTF-8 bytes
    const encoder = new TextEncoder();
    const plaintextBytes = encoder.encode(plaintext);

    // 4. Encrypt using AES-256-GCM (Web Crypto automatically appends the 16-byte auth tag)
    const ciphertextBuffer = await window.crypto.subtle.encrypt(
      {
        name: 'AES-GCM',
        iv: iv,
        tagLength: this.TAG_LENGTH_BITS
      },
      key,
      plaintextBytes
    );

    const ciphertext = new Uint8Array(ciphertextBuffer);

    return {
      salt,
      iv,
      ciphertext,
      tagLength: this.TAG_LENGTH_BITS / 8, // 16 bytes
      plaintextLength: plaintextBytes.length
    };
  },

  /**
   * Decrypt AES-256-GCM ciphertext using the user password, salt, and IV.
   * Throws an error if authentication tag verification fails (wrong password or altered data).
   * @param {Uint8Array} ciphertext - The encrypted bytes (includes 16-byte auth tag at end)
   * @param {string} password - The user's decryption password
   * @param {Uint8Array} salt - 16-byte salt from the stego payload
   * @param {Uint8Array} iv - 12-byte IV from the stego payload
   * @returns {Promise<string>} - Decrypted UTF-8 plaintext string
   */
  async decrypt(ciphertext, password, salt, iv) {
    if (!ciphertext || ciphertext.length === 0) {
      throw new Error('Encrypted payload is missing or empty.');
    }
    if (!password) {
      throw new Error('Please enter the decryption password.');
    }
    if (!salt || salt.byteLength !== this.SALT_BYTES) {
      throw new Error('Invalid salt format in stego header.');
    }
    if (!iv || iv.byteLength !== this.IV_BYTES) {
      throw new Error('Invalid IV format in stego header.');
    }

    // 1. Derive key with supplied password and extracted salt
    const key = await this.deriveKey(password, salt);

    // 2. Decrypt with AES-GCM. Web Crypto checks the 128-bit authentication tag.
    try {
      const decryptedBuffer = await window.crypto.subtle.decrypt(
        {
          name: 'AES-GCM',
          iv: iv,
          tagLength: this.TAG_LENGTH_BITS
        },
        key,
        ciphertext
      );

      const decoder = new TextDecoder('utf-8', { fatal: true });
      return decoder.decode(decryptedBuffer);
    } catch (err) {
      // AES-GCM verification failed
      throw new Error('Authentication failed: Incorrect password or corrupted payload. The data may have been altered.');
    }
  },

  /**
   * Helper to convert Uint8Array to hexadecimal string
   */
  toHex(uint8Array) {
    return Array.from(uint8Array)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  },

  /**
   * Helper to convert hex string back to Uint8Array
   */
  fromHex(hexString) {
    const clean = hexString.replace(/[^0-9a-fA-F]/g, '');
    const bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < clean.length; i += 2) {
      bytes[i / 2] = parseInt(clean.substring(i, i + 2), 16);
    }
    return bytes;
  }
};
// --- End js/crypto/aesEngine.js ---


// --- Begin js/stego/lsbEngine.js ---
/**
 * SecureStego - LSB Steganography Engine
 * Embeds and extracts encrypted binary payloads into/from digital image pixels
 * using Least Significant Bit (LSB) steganography across RGB color channels.
 * 
 * Alpha channel is strictly preserved at 255 to prevent browser premultiplication distortion.
 */

const StegoEngine = {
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
// --- End js/stego/lsbEngine.js ---


// --- Begin js/components/SampleImages.js ---
/**
 * SecureStego - Procedural Sample Carrier Image Generator
 * Generates beautiful, cybersecurity-themed sample carrier images directly on HTML5 Canvas.
 * Allows 1-click testing without needing external image downloads.
 */

const SampleImages = {
  PRESETS: [
    {
      id: 'cyber-shield',
      title: 'Cyber Shield',
      desc: 'Glowing cyan & emerald security shield with cyber grid (500x500)',
      width: 500,
      height: 500,
      draw: (ctx, w, h) => {
        // Background gradient
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#040d21');
        bg.addColorStop(0.5, '#061738');
        bg.addColorStop(1, '#020712');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Cyber grid lines
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
        ctx.lineWidth = 1;
        const step = 25;
        for (let x = 0; x < w; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Concentric radar circles
        const cx = w / 2;
        const cy = h / 2;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
        for (let r = 50; r <= 200; r += 50) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Glowing shield
        ctx.save();
        ctx.translate(cx, cy - 10);
        ctx.beginPath();
        ctx.moveTo(0, -90);
        ctx.bezierCurveTo(70, -85, 80, -40, 80, 20);
        ctx.bezierCurveTo(80, 80, 30, 115, 0, 130);
        ctx.bezierCurveTo(-30, 115, -80, 80, -80, 20);
        ctx.bezierCurveTo(-80, -40, -70, -85, 0, -90);
        ctx.closePath();

        // Shield fill
        const shieldGrad = ctx.createLinearGradient(0, -90, 0, 130);
        shieldGrad.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
        shieldGrad.addColorStop(1, 'rgba(16, 185, 129, 0.15)');
        ctx.fillStyle = shieldGrad;
        ctx.fill();

        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 18;
        ctx.stroke();

        // Inner lock symbol inside shield
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#10b981';
        ctx.fillRect(-22, 10, 44, 34);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 10, 15, Math.PI, 0, false);
        ctx.stroke();

        // Keyhole
        ctx.fillStyle = '#040d21';
        ctx.beginPath();
        ctx.arc(0, 23, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-2, 23, 4, 10);

        ctx.restore();

        // Corner cyber markers
        const drawMarker = (x, y, dx, dy) => {
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x + dx * 20, y);
          ctx.lineTo(x, y);
          ctx.lineTo(x, y + dy * 20);
          ctx.stroke();
        };
        drawMarker(20, 20, 1, 1);
        drawMarker(w - 20, 20, -1, 1);
        drawMarker(20, h - 20, 1, -1);
        drawMarker(w - 20, h - 20, -1, -1);

        // Tech caption
        ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
        ctx.font = '12px "Courier New", monospace';
        ctx.fillText('SECURE_STEGO // CARRIER_V1', 30, h - 35);
        ctx.fillText('STATUS: OPTIMAL_ENTROPY', 30, h - 20);
      }
    },
    {
      id: 'matrix-grid',
      title: 'Matrix Stream',
      desc: 'Neon emerald binary waterfall & cyber circuit matrix (600x450)',
      width: 600,
      height: 450,
      draw: (ctx, w, h) => {
        // Dark background
        ctx.fillStyle = '#030805';
        ctx.fillRect(0, 0, w, h);

        // Matrix streams
        const chars = '01ABCDEF0123456789§$%&#<>{}[]';
        ctx.font = '14px monospace';

        const cols = Math.floor(w / 18);
        for (let col = 0; col < cols; col++) {
          const x = col * 18 + 6;
          const streamLen = 12 + Math.floor(Math.sin(col * 3) * 6 + 6);
          const startY = (col * 37) % h;

          for (let row = 0; row < streamLen; row++) {
            const y = (startY + row * 16) % h;
            const char = chars[(col * 7 + row * 13) % chars.length];
            const alpha = Math.max(0.08, 1 - (row / streamLen));

            if (row === 0) {
              ctx.fillStyle = '#ffffff';
              ctx.shadowColor = '#00ff66';
              ctx.shadowBlur = 8;
            } else {
              ctx.fillStyle = `rgba(0, 255, 102, ${alpha.toFixed(2)})`;
              ctx.shadowBlur = 0;
            }
            ctx.fillText(char, x, y);
          }
        }

        // Circuit overlays
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, 200);
        ctx.lineTo(160, 200);
        ctx.lineTo(200, 240);
        ctx.lineTo(400, 240);
        ctx.lineTo(440, 200);
        ctx.lineTo(w - 40, 200);
        ctx.stroke();

        // Node dots
        const nodes = [40, 160, 200, 400, 440, w - 40];
        nodes.forEach(nx => {
          ctx.fillStyle = '#00ff66';
          ctx.beginPath();
          ctx.arc(nx, nx === 200 || nx === 400 ? 240 : 200, 4, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    },
    {
      id: 'nebula-horizon',
      title: 'Cosmic Nebula',
      desc: 'Deep purple cosmic nebula with starlight gradient (540x540)',
      width: 540,
      height: 540,
      draw: (ctx, w, h) => {
        // Deep space gradient
        const bg = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w / 1.4);
        bg.addColorStop(0, '#2e0854');
        bg.addColorStop(0.4, '#150630');
        bg.addColorStop(0.8, '#080214');
        bg.addColorStop(1, '#020005');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Nebula cloud glows
        const drawNebula = (cx, cy, r, color1, color2) => {
          const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
          rad.addColorStop(0, color1);
          rad.addColorStop(1, color2);
          ctx.fillStyle = rad;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        };

        drawNebula(w * 0.4, h * 0.45, 180, 'rgba(168, 85, 247, 0.45)', 'rgba(0,0,0,0)');
        drawNebula(w * 0.65, h * 0.55, 160, 'rgba(56, 189, 248, 0.35)', 'rgba(0,0,0,0)');
        drawNebula(w * 0.5, h * 0.35, 140, 'rgba(236, 72, 153, 0.25)', 'rgba(0,0,0,0)');

        // Stars
        for (let i = 0; i < 120; i++) {
          const sx = (i * 137.5) % w;
          const sy = (i * 219.3) % h;
          const sr = ((i * 17) % 3) * 0.7 + 0.8;
          const brightness = ((i * 31) % 10) / 10 * 0.6 + 0.4;
          ctx.fillStyle = `rgba(255, 255, 255, ${brightness.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Geometric cyber reticle
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 110, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  ],

  /**
   * Render a preset onto a fresh HTML Canvas and return its data
   * @param {string} presetId - 'cyber-shield' | 'matrix-grid' | 'nebula-horizon'
   * @returns {{canvas: HTMLCanvasElement, imageData: ImageData, dataUrl: string, width: number, height: number, name: string}}
   */
  generate(presetId = 'cyber-shield') {
    const preset = this.PRESETS.find(p => p.id === presetId) || this.PRESETS[0];
    const canvas = document.createElement('canvas');
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Draw preset graphics
    preset.draw(ctx, preset.width, preset.height);

    // Get ImageData
    const imageData = ctx.getImageData(0, 0, preset.width, preset.height);
    const dataUrl = canvas.toDataURL('image/png');

    return {
      canvas,
      ctx,
      imageData,
      dataUrl,
      width: preset.width,
      height: preset.height,
      name: `${preset.id}.png`,
      title: preset.title
    };
  }
};
// --- End js/components/SampleImages.js ---


// --- Begin js/components/Toast.js ---
/**
 * SecureStego - Toast Notification Manager
 * Provides sleek, cyber-themed animated notifications for success, error, warning, and info states.
 */


const Toast = {
  container: null,

  init() {
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.id = 'toast-container';
      this.container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-md w-full pointer-events-none px-4';
      document.body.appendChild(this.container);
    }
  },

  show({ title, message, type = 'info', duration = 4000 }) {
    this.init();

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto transform translate-y-4 opacity-0 transition-all duration-300 ease-out flex items-start gap-3 p-4 rounded-xl backdrop-blur-xl border shadow-2xl';

    let iconHtml = '';
    let borderCls = '';
    let bgCls = '';
    let titleColor = '';

    switch (type) {
      case 'success':
        iconHtml = Icons.shieldCheck('w-6 h-6 text-emerald-400 shrink-0 mt-0.5');
        borderCls = 'border-emerald-500/40 shadow-emerald-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-emerald-400';
        break;
      case 'error':
        iconHtml = Icons.alertCircle('w-6 h-6 text-rose-400 shrink-0 mt-0.5');
        borderCls = 'border-rose-500/40 shadow-rose-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-rose-400';
        break;
      case 'warning':
        iconHtml = Icons.alertCircle('w-6 h-6 text-amber-400 shrink-0 mt-0.5');
        borderCls = 'border-amber-500/40 shadow-amber-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-amber-400';
        break;
      default: // info
        iconHtml = Icons.info('w-6 h-6 text-cyan-400 shrink-0 mt-0.5');
        borderCls = 'border-cyan-500/40 shadow-cyan-500/10';
        bgCls = 'bg-slate-900/90 text-slate-100';
        titleColor = 'text-cyan-400';
    }

    toast.classList.add(...borderCls.split(' '), ...bgCls.split(' '));

    toast.innerHTML = `
      ${iconHtml}
      <div class="flex-1 min-w-0">
        ${title ? `<h4 class="text-sm font-semibold tracking-wide ${titleColor}">${title}</h4>` : ''}
        <p class="text-xs text-slate-300 mt-0.5 leading-relaxed break-words">${message}</p>
      </div>
      <button class="text-slate-400 hover:text-slate-200 transition-colors shrink-0 ml-1 mt-0.5 focus:outline-none" aria-label="Close">
        ${Icons.close('w-4 h-4')}
      </button>
    `;

    const closeBtn = toast.querySelector('button');
    const dismiss = () => {
      toast.classList.remove('translate-y-0', 'opacity-100');
      toast.classList.add('translate-y-4', 'opacity-0');
      setTimeout(() => {
        if (toast.parentNode) {
          toast.parentNode.removeChild(toast);
        }
      }, 300);
    };

    closeBtn.addEventListener('click', dismiss);
    this.container.appendChild(toast);

    // Animate in
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-4', 'opacity-0');
      toast.classList.add('translate-y-0', 'opacity-100');
    });

    if (duration > 0) {
      setTimeout(dismiss, duration);
    }
  },

  success(message, title = 'Success') {
    this.show({ title, message, type: 'success' });
  },

  error(message, title = 'Error') {
    this.show({ title, message, type: 'error', duration: 6000 });
  },

  warning(message, title = 'Warning') {
    this.show({ title, message, type: 'warning' });
  },

  info(message, title = 'Notification') {
    this.show({ title, message, type: 'info' });
  }
};
// --- End js/components/Toast.js ---


// --- Begin js/components/Navbar.js ---
/**
 * SecureStego - Navigation Bar Component
 * Responsive cybersecurity-themed navbar with logo, 7 menu links, theme toggle, and mobile menu.
 */


const Navbar = {
  NAV_ITEMS: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Project' },
    { id: 'how-it-works', label: 'How It Works' },
    { id: 'hide', label: 'Hide Message', badge: 'Core' },
    { id: 'extract', label: 'Extract Message', badge: 'Core' },
    { id: 'security', label: 'Security' },
    { id: 'contact', label: 'Contact' }
  ],

  render(activePage = 'home', isDarkMode = true, scanlinesActive = false, sessionHasImage = false) {
    return `
      <nav class="sticky top-0 z-40 w-full backdrop-blur-xl bg-slate-950/80 border-b border-cyan-500/15 transition-all duration-300">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-20">
            
            <!-- Logo Section -->
            <a href="#home" class="nav-brand flex items-center gap-3 group focus:outline-none" data-page="home">
              <div class="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-400/40 text-cyan-400 group-hover:border-cyan-300 group-hover:text-cyan-300 transition-all duration-300 shadow-lg shadow-cyan-500/10">
                ${Icons.shieldCheck('w-6 h-6')}
                <span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></span>
                <span class="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full"></span>
              </div>
              <div class="flex flex-col">
                <span class="text-xl font-extrabold tracking-wider bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent group-hover:brightness-110 transition-all">
                  SecureStego
                </span>
                <span class="text-[10px] uppercase font-mono tracking-widest text-slate-400 group-hover:text-slate-300">
                  AES-256 + LSB PROTOCOL
                </span>
              </div>
            </a>

            <!-- Desktop Navigation Links (All 7 Menu Items) -->
            <div class="hidden lg:flex items-center gap-1.5">
              ${this.NAV_ITEMS.map(item => {
                const isActive = activePage === item.id;
                const activeClasses = isActive
                  ? 'bg-cyan-500/10 text-cyan-300 border-cyan-500/40 shadow-sm shadow-cyan-500/20 font-semibold'
                  : 'text-slate-300 hover:text-cyan-300 hover:bg-slate-900/60 border-transparent font-medium';
                
                return `
                  <a href="#${item.id}" data-page="${item.id}" 
                     class="nav-link relative px-3.5 py-2 rounded-lg text-sm transition-all duration-200 border flex items-center gap-1.5 ${activeClasses}">
                    <span>${item.label}</span>
                    ${item.badge ? `
                      <span class="px-1.5 py-0.5 text-[10px] uppercase tracking-wider rounded-full font-mono ${isActive ? 'bg-cyan-400/20 text-cyan-300' : 'bg-slate-800 text-slate-400'}">
                        ${item.badge}
                      </span>
                    ` : ''}
                    ${isActive ? `<span class="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-cyan-400 to-emerald-400 rounded-full"></span>` : ''}
                  </a>
                `;
              }).join('')}
            </div>

            <!-- Header Action Controls -->
            <div class="hidden md:flex items-center gap-3">
              <!-- Scanlines toggle -->
              <button id="toggle-scanlines-btn" 
                      title="Toggle Cyber Scanlines Effect" 
                      class="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/30 transition-all focus:outline-none">
                ${Icons.terminal('w-4 h-4')}
              </button>

              <!-- Dark/Light Theme Toggle -->
              <button id="theme-toggle-btn" 
                      title="Toggle Dark / Light Theme" 
                      class="p-2 rounded-lg border border-slate-800 bg-slate-900/60 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/30 transition-all focus:outline-none">
                ${isDarkMode ? Icons.sun('w-4 h-4 text-amber-300') : Icons.moon('w-4 h-4 text-cyan-400')}
              </button>

              <!-- Direct CTA to Hide module -->
              <a href="#hide" data-page="hide" 
                 class="nav-link px-4 py-2 rounded-lg text-xs uppercase tracking-wider font-bold btn-cyber-primary flex items-center gap-2">
                ${Icons.lock('w-3.5 h-3.5')}
                <span>Hide Message</span>
              </a>
            </div>

            <!-- Mobile Hamburger Toggle -->
            <div class="flex items-center gap-2 lg:hidden">
              <button id="mobile-theme-toggle" class="p-2 rounded-lg border border-slate-800 bg-slate-900 text-slate-300">
                ${isDarkMode ? Icons.sun('w-4 h-4 text-amber-300') : Icons.moon('w-4 h-4 text-cyan-400')}
              </button>
              <button id="mobile-menu-toggle" class="p-2 rounded-lg border border-cyan-500/30 bg-slate-900 text-cyan-400 focus:outline-none">
                ${Icons.menu('w-6 h-6')}
              </button>
            </div>

          </div>
        </div>

        <!-- Mobile Drawer Menu -->
        <div id="mobile-menu" class="hidden lg:hidden border-b border-cyan-500/20 bg-slate-950/95 backdrop-blur-2xl px-4 pt-3 pb-6 space-y-2">
          ${this.NAV_ITEMS.map(item => {
            const isActive = activePage === item.id;
            return `
              <a href="#${item.id}" data-page="${item.id}" 
                 class="nav-link-mobile block px-4 py-2.5 rounded-lg text-sm font-medium transition-all flex items-center justify-between ${isActive ? 'bg-cyan-500/15 text-cyan-300 border border-cyan-500/40' : 'text-slate-300 hover:bg-slate-900'}">
                <span>${item.label}</span>
                ${item.badge ? `<span class="px-2 py-0.5 text-[10px] uppercase font-mono rounded bg-slate-800 text-cyan-400">${item.badge}</span>` : ''}
              </a>
            `;
          }).join('')}
          <div class="pt-3 border-t border-slate-800 flex gap-2">
            <a href="#hide" data-page="hide" class="nav-link-mobile flex-1 py-2.5 text-center text-xs font-bold uppercase rounded-lg btn-cyber-primary">
              Hide Message
            </a>
            <a href="#extract" data-page="extract" class="nav-link-mobile flex-1 py-2.5 text-center text-xs font-bold uppercase rounded-lg border border-cyan-500/40 bg-slate-900 text-cyan-300">
              Extract Message
            </a>
          </div>
        </div>
      </nav>
    `;
  }
};
// --- End js/components/Navbar.js ---


// --- Begin js/components/Footer.js ---
/**
 * SecureStego - Footer Component
 */


const Footer = {
  render() {
    return `
      <footer class="mt-20 border-t border-cyan-500/15 bg-slate-950/90 text-slate-400 py-12 relative overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            <!-- Col 1: Brand & Guarantee -->
            <div class="md:col-span-2 space-y-4">
              <div class="flex items-center gap-3">
                <div class="flex items-center justify-center w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-400/30 text-cyan-400">
                  ${Icons.shieldCheck('w-5 h-5')}
                </div>
                <span class="text-lg font-bold tracking-wider text-slate-100">SecureStego</span>
              </div>
              <p class="text-sm text-slate-400 leading-relaxed max-w-md">
                Military-grade confidential data hiding platform combining authenticated AES-256-GCM encryption with spatial Least Significant Bit (LSB) digital image steganography.
              </p>
              <div class="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg w-fit">
                ${Icons.shield('w-3.5 h-3.5')}
                <span>100% Client-Side • Zero-Knowledge Architecture</span>
              </div>
            </div>

            <!-- Col 2: Navigation Links -->
            <div>
              <h4 class="text-xs uppercase font-mono tracking-wider text-slate-200 font-semibold mb-3">Navigation</h4>
              <ul class="space-y-2 text-sm">
                <li><a href="#home" class="nav-link hover:text-cyan-300 transition-colors" data-page="home">Home</a></li>
                <li><a href="#about" class="nav-link hover:text-cyan-300 transition-colors" data-page="about">About Project</a></li>
                <li><a href="#how-it-works" class="nav-link hover:text-cyan-300 transition-colors" data-page="how-it-works">How It Works</a></li>
                <li><a href="#hide" class="nav-link hover:text-cyan-300 transition-colors" data-page="hide">Hide Message</a></li>
                <li><a href="#extract" class="nav-link hover:text-cyan-300 transition-colors" data-page="extract">Extract Message</a></li>
                <li><a href="#security" class="nav-link hover:text-cyan-300 transition-colors" data-page="security">Security</a></li>
                <li><a href="#contact" class="nav-link hover:text-cyan-300 transition-colors" data-page="contact">Contact</a></li>
              </ul>
            </div>

            <!-- Col 3: Cryptography Specs -->
            <div>
              <h4 class="text-xs uppercase font-mono tracking-wider text-slate-200 font-semibold mb-3">Specifications</h4>
              <ul class="space-y-2 text-xs font-mono text-slate-400">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>AES-256-GCM (Authenticated)</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>PBKDF2-SHA256 (100k Iters)</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-purple-400"></span>
                  <span>128-bit Salt + 96-bit IV</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-cyan-400"></span>
                  <span>3-Channel RGB LSB Embedding</span>
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  <span>Lossless PNG Preservation</span>
                </li>
              </ul>
            </div>

          </div>

          <div class="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
            <div>
              © 2026 SecureStego. Built for Cybersecurity and Cryptography Research.
            </div>
            <div class="flex items-center gap-4 text-slate-400">
              <span>Web Crypto API</span>
              <span>•</span>
              <span>HTML5 Canvas</span>
              <span>•</span>
              <span>Zero Server Transmission</span>
            </div>
          </div>
        </div>
      </footer>
    `;
  }
};
// --- End js/components/Footer.js ---


// --- Begin js/pages/HomePage.js ---
/**
 * SecureStego - Home Page
 * Attractive cybersecurity landing page with hero, animated illustration, key features, and specs.
 */


const HomePage = {
  render() {
    return `
      <div class="space-y-24 py-6">
        
        <!-- Hero Section -->
        <section class="relative overflow-hidden pt-8 pb-12">
          <!-- Cyber ambient glows -->
          <div class="absolute -top-32 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-gradient-to-tr from-cyan-500/20 via-emerald-500/15 to-purple-500/20 blur-[120px] rounded-full pointer-events-none -z-10"></div>
          
          <div class="max-w-5xl mx-auto text-center space-y-8">
            
            <!-- Security Badge -->
            <div class="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-slate-900/90 border border-cyan-500/30 text-cyan-300 text-xs font-mono tracking-wider shadow-lg shadow-cyan-500/5 animate-cyber-float">
              <span class="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              <span class="font-bold">DEFENSE-IN-DEPTH</span>
              <span class="text-slate-500">|</span>
              <span>AES-256-GCM + LSB SPATIAL STEGANOGRAPHY</span>
            </div>

            <!-- Main Heading (Exact from requirement) -->
            <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.15]">
              Secure Data Hiding Using <br class="hidden sm:inline" />
              <span class="bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent neon-glow-cyan">
                AES Encryption
              </span> 
              & 
              <span class="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent neon-glow-emerald">
                LSB Steganography
              </span>
            </h1>

            <!-- Subtitle (Exact from requirement) -->
            <p class="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 leading-relaxed font-normal">
              Protect your confidential information by encrypting messages and hiding them securely inside digital images.
            </p>

            <!-- Two Main CTA Buttons -->
            <div class="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <a href="#hide" data-page="hide" 
                 class="nav-link w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider btn-cyber-primary flex items-center justify-center gap-3">
                ${Icons.lock('w-5 h-5')}
                <span>Hide Secret Message</span>
                ${Icons.arrowRight('w-4 h-4')}
              </a>

              <a href="#extract" data-page="extract" 
                 class="nav-link w-full sm:w-auto px-8 py-4 rounded-xl text-sm font-bold uppercase tracking-wider bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center justify-center gap-3 shadow-lg shadow-cyan-950/40">
                ${Icons.unlock('w-5 h-5')}
                <span>Extract Secret Message</span>
              </a>
            </div>

            <!-- Quick stats bar -->
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-8">
              <div class="glass-panel p-4 rounded-xl text-center">
                <div class="text-2xl font-mono font-bold text-cyan-400">256-Bit</div>
                <div class="text-xs text-slate-400 uppercase tracking-wider mt-1">AES-GCM Key Strength</div>
              </div>
              <div class="glass-panel p-4 rounded-xl text-center">
                <div class="text-2xl font-mono font-bold text-emerald-400">100,000</div>
                <div class="text-xs text-slate-400 uppercase tracking-wider mt-1">PBKDF2 Iterations</div>
              </div>
              <div class="glass-panel p-4 rounded-xl text-center">
                <div class="text-2xl font-mono font-bold text-purple-400">&lt; 0.39%</div>
                <div class="text-xs text-slate-400 uppercase tracking-wider mt-1">Pixel LSB Alteration</div>
              </div>
              <div class="glass-panel p-4 rounded-xl text-center">
                <div class="text-2xl font-mono font-bold text-teal-400">0 Bytes</div>
                <div class="text-xs text-slate-400 uppercase tracking-wider mt-1">Server Data Transfer</div>
              </div>
            </div>

          </div>
        </section>

        <!-- Animated Encryption-to-Image-Hiding Illustration -->
        <section class="max-w-6xl mx-auto">
          <div class="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden border-cyan-500/20">
            <div class="flex flex-col md:flex-row items-center justify-between gap-6 mb-8 border-b border-slate-800 pb-6">
              <div>
                <span class="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">Interactive Security Architecture</span>
                <h2 class="text-2xl font-bold text-slate-100 mt-1">End-to-End Cryptographic & Steganographic Pipeline</h2>
              </div>
              <div class="flex items-center gap-2 text-xs font-mono text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20">
                ${Icons.sparkles('w-4 h-4')}
                <span>Click stages to inspect payload format</span>
              </div>
            </div>

            <!-- Visual Stages Progression -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 relative">
              
              <!-- Stage 1 -->
              <div class="glass-panel p-4 rounded-xl border-slate-800 hover:border-cyan-400/50 transition-all text-center space-y-3 group cursor-pointer" onclick="window.showStageDetail('stage1')">
                <div class="w-10 h-10 mx-auto rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  ${Icons.terminal('w-5 h-5')}
                </div>
                <div class="text-xs font-mono text-cyan-400 font-bold">STEP 01</div>
                <h3 class="text-sm font-semibold text-slate-200">Secret Message</h3>
                <p class="text-xs text-slate-400 leading-normal">Plaintext UTF-8 string entered by sender</p>
                <div class="bg-slate-950/80 p-2 rounded text-[11px] font-mono text-slate-300 truncate border border-slate-800">
                  "Confidential Data"
                </div>
              </div>

              <!-- Stage 2 -->
              <div class="glass-panel p-4 rounded-xl border-slate-800 hover:border-emerald-400/50 transition-all text-center space-y-3 group cursor-pointer" onclick="window.showStageDetail('stage2')">
                <div class="w-10 h-10 mx-auto rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  ${Icons.key('w-5 h-5')}
                </div>
                <div class="text-xs font-mono text-emerald-400 font-bold">STEP 02</div>
                <h3 class="text-sm font-semibold text-slate-200">AES-256-GCM</h3>
                <p class="text-xs text-slate-400 leading-normal">PBKDF2 key derivation + 12B IV + 16B Auth Tag</p>
                <div class="bg-slate-950/80 p-2 rounded text-[11px] font-mono text-emerald-400 truncate border border-slate-800">
                  9f8a3c...e47b
                </div>
              </div>

              <!-- Stage 3 -->
              <div class="glass-panel p-4 rounded-xl border-slate-800 hover:border-purple-400/50 transition-all text-center space-y-3 group cursor-pointer" onclick="window.showStageDetail('stage3')">
                <div class="w-10 h-10 mx-auto rounded-lg bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  ${Icons.binary('w-5 h-5')}
                </div>
                <div class="text-xs font-mono text-purple-400 font-bold">STEP 03</div>
                <h3 class="text-sm font-semibold text-slate-200">Binary Conversion</h3>
                <p class="text-xs text-slate-400 leading-normal">Formatted binary stream with 'STEG' magic & length</p>
                <div class="bg-slate-950/80 p-2 rounded text-[11px] font-mono text-purple-300 truncate border border-slate-800">
                  01010011 01010100
                </div>
              </div>

              <!-- Stage 4 -->
              <div class="glass-panel p-4 rounded-xl border-slate-800 hover:border-cyan-400/50 transition-all text-center space-y-3 group cursor-pointer" onclick="window.showStageDetail('stage4')">
                <div class="w-10 h-10 mx-auto rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  ${Icons.sliders('w-5 h-5')}
                </div>
                <div class="text-xs font-mono text-cyan-400 font-bold">STEP 04</div>
                <h3 class="text-sm font-semibold text-slate-200">LSB Embedding</h3>
                <p class="text-xs text-slate-400 leading-normal">Least significant bit injected in R, G, B channels</p>
                <div class="bg-slate-950/80 p-2 rounded text-[11px] font-mono text-cyan-300 truncate border border-slate-800">
                  RGB: (r & ~1) | bit
                </div>
              </div>

              <!-- Stage 5 -->
              <div class="glass-panel p-4 rounded-xl border-slate-800 hover:border-emerald-400/50 transition-all text-center space-y-3 group cursor-pointer" onclick="window.showStageDetail('stage5')">
                <div class="w-10 h-10 mx-auto rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                  ${Icons.image('w-5 h-5')}
                </div>
                <div class="text-xs font-mono text-emerald-400 font-bold">STEP 05</div>
                <h3 class="text-sm font-semibold text-slate-200">Stego PNG Image</h3>
                <p class="text-xs text-slate-400 leading-normal">Visually identical image ready for secure sharing</p>
                <div class="bg-slate-950/80 p-2 rounded text-[11px] font-mono text-emerald-300 truncate border border-slate-800">
                  Lossless .png output
                </div>
              </div>

            </div>

            <!-- Dynamic stage inspector box -->
            <div id="stage-inspector" class="mt-6 p-4 rounded-xl bg-slate-950/90 border border-cyan-500/30 flex items-start gap-4">
              <div class="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 shrink-0">
                ${Icons.info('w-5 h-5')}
              </div>
              <div class="space-y-1">
                <div class="text-xs font-mono text-cyan-400 uppercase tracking-wider font-bold" id="inspector-title">
                  Interactive Pipeline Stage 01: Secret Message
                </div>
                <p class="text-xs text-slate-300 leading-relaxed" id="inspector-desc">
                  The sender drafts a confidential text payload. The text is kept strictly inside local browser memory using modern Web Standards, preventing accidental leaks to cloud caches or history logs.
                </p>
              </div>
            </div>

          </div>
        </section>

        <!-- Key Features Grid -->
        <section class="max-w-6xl mx-auto space-y-10">
          <div class="text-center space-y-2">
            <span class="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Why SecureStego?</span>
            <h2 class="text-3xl font-bold text-slate-100">Enterprise Cybersecurity Architecture</h2>
            <p class="text-sm text-slate-400 max-w-xl mx-auto">Engineered to eliminate single points of failure through dual-layer defense.</p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <!-- Feature 1 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                ${Icons.shieldCheck('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">AES-256-GCM Encryption</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Utilizes the Galois/Counter Mode (GCM) authenticated cipher. Beyond confidentiality, GCM provides built-in 128-bit authentication tag verification to detect any tampering or wrong passwords.
              </p>
            </div>

            <!-- Feature 2 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                ${Icons.image('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">LSB Image Steganography</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Secret bits are injected into the least significant bit of RGB pixel values. Since the color changes by at most 1 unit out of 255 (a 0.39% shift), the carrier image appears 100% indistinguishable to the human eye.
              </p>
            </div>

            <!-- Feature 3 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center">
                ${Icons.cpu('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">100% Client-Side Processing</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                All cryptographic derivations and pixel manipulations are executed locally using the W3C Web Crypto API and HTML5 Canvas. No plaintexts or images are transmitted over the network.
              </p>
            </div>

            <!-- Feature 4 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center">
                ${Icons.key('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">PBKDF2 Key Hardening</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Passphrases are transformed into 256-bit cryptographic keys via PBKDF2 with HMAC-SHA-256 and 100,000 computation rounds, paired with a 16-byte cryptographically secure random salt.
              </p>
            </div>

            <!-- Feature 5 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                ${Icons.layers('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">Lossless PNG Architecture</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Lossy formats like JPEG apply Discrete Cosine Transform (DCT) quantization that destroys LSB bits. SecureStego generates pristine, lossless PNGs to guarantee exact bit preservation.
              </p>
            </div>

            <!-- Feature 6 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 relative group">
              <div class="w-12 h-12 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center">
                ${Icons.zap('w-6 h-6')}
              </div>
              <h3 class="text-lg font-bold text-slate-100">Capacity & Integrity Shield</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Automatic carrier capacity calculation warns before embedding. Integrated magic headers ('STEG') and version markers prevent corruption and handle invalid image files cleanly.
              </p>
            </div>

          </div>
        </section>

        <!-- Dual Layer Philosophy Callout -->
        <section class="max-w-5xl mx-auto">
          <div class="glass-panel-glow p-8 sm:p-10 rounded-3xl relative overflow-hidden">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div class="space-y-4">
                <span class="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">Dual-Layer Security Model</span>
                <h3 class="text-2xl sm:text-3xl font-extrabold text-slate-100 leading-tight">
                  Why Cryptography + Steganography?
                </h3>
                <p class="text-sm text-slate-300 leading-relaxed">
                  <strong class="text-cyan-300">Encryption protects the contents</strong> of a message, but leaves the transmission conspicuous — adversaries know a secret exists.
                </p>
                <p class="text-sm text-slate-300 leading-relaxed">
                  <strong class="text-emerald-300">Steganography conceals the existence</strong> of the transmission. If an adversary inspects network traffic, they only see an innocuous PNG photo.
                </p>
                <p class="text-sm text-slate-300 leading-relaxed">
                  Combined, even if steganalysis detects hidden bits, the adversary faces an unbreakable AES-256-GCM cipher without the password.
                </p>
              </div>

              <!-- Visual Dual Layer Box -->
              <div class="bg-slate-950/80 p-6 rounded-2xl border border-emerald-500/30 space-y-4">
                <div class="flex items-center justify-between text-xs font-mono border-b border-slate-800 pb-3">
                  <span class="text-slate-400">Security Layer</span>
                  <span class="text-emerald-400">Defense Objective</span>
                </div>
                <div class="flex items-center justify-between text-sm py-2 border-b border-slate-800/60">
                  <span class="text-slate-200 font-medium flex items-center gap-2">
                    ${Icons.image('w-4 h-4 text-emerald-400')} LSB Carrier
                  </span>
                  <span class="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded">Hides Presence</span>
                </div>
                <div class="flex items-center justify-between text-sm py-2 border-b border-slate-800/60">
                  <span class="text-slate-200 font-medium flex items-center gap-2">
                    ${Icons.lock('w-4 h-4 text-cyan-400')} AES-256-GCM
                  </span>
                  <span class="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded">Guarantees Privacy</span>
                </div>
                <div class="flex items-center justify-between text-sm py-2 border-b border-slate-800/60">
                  <span class="text-slate-200 font-medium flex items-center gap-2">
                    ${Icons.shieldCheck('w-4 h-4 text-purple-400')} 128-bit GCM Tag
                  </span>
                  <span class="text-xs font-mono text-purple-400 bg-purple-500/10 px-2 py-0.5 rounded">Detects Tampering</span>
                </div>
                <div class="pt-2">
                  <a href="#about" data-page="about" class="nav-link text-xs text-cyan-300 hover:text-cyan-200 flex items-center gap-1 font-mono">
                    <span>Read in-depth theoretical analysis</span>
                    ${Icons.arrowRight('w-3.5 h-3.5')}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

      </div>
    `;
  },

  setupListeners() {
    window.showStageDetail = (stageId) => {
      const titleEl = document.getElementById('inspector-title');
      const descEl = document.getElementById('inspector-desc');
      if (!titleEl || !descEl) return;

      switch (stageId) {
        case 'stage1':
          titleEl.textContent = 'Interactive Pipeline Stage 01: Secret Message';
          descEl.textContent = 'The user provides arbitrary UTF-8 text (e.g. passwords, coordinates, medical records). The message stays entirely in RAM and is never stored on disk or sent over a network.';
          break;
        case 'stage2':
          titleEl.textContent = 'Interactive Pipeline Stage 02: AES-256-GCM Cipher';
          descEl.textContent = 'The password is run through PBKDF2 with 100,000 SHA-256 rounds and a 16-byte random salt. AES-GCM encrypts with a fresh 12-byte IV and creates a 128-bit authentication tag.';
          break;
        case 'stage3':
          titleEl.textContent = 'Interactive Pipeline Stage 03: Binary Conversion & Framing';
          descEl.textContent = 'A binary envelope is constructed: 4-byte Magic ("STEG") + 1-byte Version (0x01) + 16-byte Salt + 12-byte IV + 4-byte Payload Length + Ciphertext. Bytes are converted to a bitstream.';
          break;
        case 'stage4':
          titleEl.textContent = 'Interactive Pipeline Stage 04: LSB Pixel Injection';
          descEl.textContent = 'Each bit is written to the least significant bit of the Red, Green, and Blue channels of carrier pixels: (channel & 0xFE) | bit. Alpha channel is kept at 255 to prevent canvas alpha premultiplication.';
          break;
        case 'stage5':
          titleEl.textContent = 'Interactive Pipeline Stage 05: Stego Image PNG Export';
          descEl.textContent = 'The canvas is converted into a lossless PNG data stream. Because PNG uses lossless Deflate compression, all embedded bit values are preserved with 100% fidelity.';
          break;
      }
    };
  }
};
// --- End js/pages/HomePage.js ---


// --- Begin js/pages/AboutPage.js ---
/**
 * SecureStego - About Project Page
 * Comprehensive, clear educational breakdown of AES Encryption, LSB Steganography, Objectives, and Advantages.
 */


const AboutPage = {
  render() {
    return `
      <div class="max-w-5xl mx-auto space-y-16 py-6">
        
        <!-- Header -->
        <div class="text-center space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            ${Icons.info('w-4 h-4')}
            <span>ACADEMIC & TECHNICAL OVERVIEW</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            About The SecureStego Project
          </h1>
          <p class="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            A comprehensive cryptographic system combining mathematical symmetric ciphers with digital image steganography for defense-in-depth security.
          </p>
        </div>

        <!-- Project Objective Card -->
        <div class="glass-panel p-8 rounded-3xl border-cyan-500/30 relative overflow-hidden space-y-4">
          <div class="flex items-center gap-3">
            <div class="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              ${Icons.shieldCheck('w-6 h-6')}
            </div>
            <h2 class="text-2xl font-bold text-slate-100">Project Objective</h2>
          </div>
          <p class="text-slate-300 leading-relaxed text-base">
            The primary objective of <strong>SecureStego</strong> is to provide an additional layer of security by encrypting confidential text using the Advanced Encryption Standard (AES) and hiding the resulting encrypted data inside a standard digital image carrier using Least Significant Bit (LSB) steganography.
          </p>
          <div class="p-4 rounded-xl bg-slate-950/70 border border-slate-800 text-sm text-slate-300 space-y-2">
            <div class="font-semibold text-cyan-400 font-mono text-xs uppercase tracking-wider">The Core Defense Thesis:</div>
            <p>
              Traditional encryption protects confidentiality, but marks the file as suspicious to automated network sniffers and censors. Traditional steganography conceals the transmission, but if an attacker detects the hidden bits, the plaintext is exposed. 
              <strong>By cascading AES-256-GCM encryption with LSB steganography, both vulnerabilities are simultaneously neutralized.</strong>
            </p>
          </div>
        </div>

        <!-- Two Core Technologies Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <!-- AES Card -->
          <div class="glass-panel p-8 rounded-3xl space-y-5 border-cyan-500/20 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center">
                ${Icons.lock('w-6 h-6')}
              </div>
              <h3 class="text-2xl font-bold text-slate-100">AES Encryption</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                <strong>AES (Advanced Encryption Standard)</strong> is a symmetric encryption algorithm that converts readable messages into encrypted ciphertext using a secret key.
              </p>
              <div class="space-y-3 text-xs text-slate-400">
                <div class="flex items-start gap-2.5">
                  <span class="text-cyan-400 font-bold font-mono">01.</span>
                  <span><strong>Symmetric Cipher:</strong> The same derived key is used for both encryption and decryption, eliminating public-key computation bottlenecks.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <span class="text-cyan-400 font-bold font-mono">02.</span>
                  <span><strong>256-bit Key Space:</strong> With 2<sup>256</sup> possible keys (~1.15 × 10<sup>77</sup>), brute-force decryption would take billions of years using modern supercomputing.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <span class="text-cyan-400 font-bold font-mono">03.</span>
                  <span><strong>Galois/Counter Mode (GCM):</strong> Provides authenticated encryption that outputs a 128-bit authentication tag to verify that data has not been modified.</span>
                </div>
              </div>
            </div>
            <div class="p-3 rounded-lg bg-cyan-950/30 border border-cyan-500/20 text-[11px] font-mono text-cyan-300">
              NIST FIPS 197 Standard • Built via W3C Web Crypto API
            </div>
          </div>

          <!-- LSB Steganography Card -->
          <div class="glass-panel p-8 rounded-3xl space-y-5 border-emerald-500/20 flex flex-col justify-between">
            <div class="space-y-4">
              <div class="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center">
                ${Icons.image('w-6 h-6')}
              </div>
              <h3 class="text-2xl font-bold text-slate-100">LSB Steganography</h3>
              <p class="text-sm text-slate-300 leading-relaxed">
                <strong>Least Significant Bit (LSB) steganography</strong> is a technique that hides secret information inside the least significant bits of image pixels.
              </p>
              <div class="space-y-3 text-xs text-slate-400">
                <div class="flex items-start gap-2.5">
                  <span class="text-emerald-400 font-bold font-mono">01.</span>
                  <span><strong>Color Channel Representation:</strong> Each pixel is composed of 8-bit color channels (Red, Green, Blue) with values from 0 to 255.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <span class="text-emerald-400 font-bold font-mono">02.</span>
                  <span><strong>Imperceptible Shift:</strong> Changing the 8th bit alters the color channel value by only ±1 (e.g., 200 becomes 201), a tiny 0.39% shift that human eyes cannot perceive.</span>
                </div>
                <div class="flex items-start gap-2.5">
                  <span class="text-emerald-400 font-bold font-mono">03.</span>
                  <span><strong>High Carrier Capacity:</strong> A standard 600×600 pixel image provides 1,080,000 bits (~135 KB) of hidden payload storage across RGB channels.</span>
                </div>
              </div>
            </div>
            <div class="p-3 rounded-lg bg-emerald-950/30 border border-emerald-500/20 text-[11px] font-mono text-emerald-300">
              Spatial Domain Embedding • Lossless PNG Formats
            </div>
          </div>

        </div>

        <!-- Five Core Advantages (Exact from requirements) -->
        <div class="space-y-8">
          <div class="text-center space-y-2">
            <span class="text-xs font-mono uppercase tracking-widest text-emerald-400 font-bold">Key Benefits</span>
            <h2 class="text-3xl font-bold text-slate-100">Core Advantages of the System</h2>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            
            <!-- Adv 1 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3">
              <div class="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-bold font-mono">
                01
              </div>
              <h4 class="text-lg font-bold text-slate-100">Confidentiality</h4>
              <p class="text-xs text-slate-400 leading-relaxed">
                Even if the carrier image is inspected byte-by-byte by an adversary with steganalysis tools, the recovered payload is indistinguishable from random noise without the AES decryption key.
              </p>
            </div>

            <!-- Adv 2 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3">
              <div class="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center font-bold font-mono">
                02
              </div>
              <h4 class="text-lg font-bold text-slate-100">Data Protection</h4>
              <p class="text-xs text-slate-400 leading-relaxed">
                The Galois/Counter Mode (GCM) authentication tag protects data integrity. If any pixel containing the ciphertext is modified or compressed, decryption fails instantly and cleanly.
              </p>
            </div>

            <!-- Adv 3 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3">
              <div class="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold font-mono">
                03
              </div>
              <h4 class="text-lg font-bold text-slate-100">Secure Communication</h4>
              <p class="text-xs text-slate-400 leading-relaxed">
                Parties can communicate over untrusted public channels, social media, or email attachments without arousing suspicion, bypassing automated deep packet inspection (DPI) keywords.
              </p>
            </div>

            <!-- Adv 4 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3">
              <div class="w-10 h-10 rounded-xl bg-teal-500/10 border border-teal-500/30 text-teal-400 flex items-center justify-center font-bold font-mono">
                04
              </div>
              <h4 class="text-lg font-bold text-slate-100">Hidden Message Transmission</h4>
              <p class="text-xs text-slate-400 leading-relaxed">
                Provides plausible deniability. The presence of the secret message is completely obscured; to any casual observer or automated scanner, the file is simply a standard photo or artwork.
              </p>
            </div>

            <!-- Adv 5 -->
            <div class="glass-panel p-6 rounded-2xl space-y-3 sm:col-span-2 lg:col-span-2">
              <div class="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-bold font-mono">
                05
              </div>
              <h4 class="text-lg font-bold text-slate-100">Additional Security Through Layering</h4>
              <p class="text-xs text-slate-400 leading-relaxed">
                Combining mathematical cryptography with digital image steganography creates a true defense-in-depth model. If either individual layer suffers a hypothetical zero-day flaw, the complementary layer continues to protect the user's communications.
              </p>
            </div>

          </div>
        </div>

        <!-- Interactive LSB Visual Explainer Card -->
        <div class="glass-panel p-8 rounded-3xl border-slate-800 space-y-6">
          <div class="flex items-center gap-3">
            <div class="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              ${Icons.binary('w-6 h-6')}
            </div>
            <div>
              <h3 class="text-xl font-bold text-slate-100">LSB Mathematical Mechanics</h3>
              <p class="text-xs text-slate-400">How individual color channel bits are safely altered</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
            <div class="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-slate-400 font-bold">1. ORIGINAL PIXEL BYTE</div>
              <div class="text-xl text-cyan-400 font-extrabold">204</div>
              <div class="text-slate-500">Binary: 1100110<span class="text-cyan-300 font-bold underline">0</span></div>
              <div class="text-[11px] text-slate-400">The 8th bit is 0</div>
            </div>

            <div class="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-slate-400 font-bold">2. SECRET BIT TO EMBED</div>
              <div class="text-xl text-emerald-400 font-extrabold">Bit = 1</div>
              <div class="text-slate-500">Formula: (204 & 0xFE) | 1</div>
              <div class="text-[11px] text-slate-400">Clears LSB and inserts 1</div>
            </div>

            <div class="bg-slate-950/80 p-4 rounded-xl border border-slate-800 space-y-2">
              <div class="text-slate-400 font-bold">3. STEGO PIXEL BYTE</div>
              <div class="text-xl text-purple-400 font-extrabold">205</div>
              <div class="text-slate-500">Binary: 1100110<span class="text-emerald-400 font-bold underline">1</span></div>
              <div class="text-[11px] text-emerald-400 font-semibold">Change: +1 / 255 (0.39%)</div>
            </div>
          </div>
        </div>

      </div>
    `;
  }
};
// --- End js/pages/AboutPage.js ---


// --- Begin js/pages/HowItWorksPage.js ---
/**
 * SecureStego - How It Works Page
 * Detailed animated visual flowcharts for Sender Side and Receiver Side, plus interactive bit-level demo.
 */


const HowItWorksPage = {
  render() {
    return `
      <div class="max-w-6xl mx-auto space-y-20 py-6">
        
        <!-- Header -->
        <div class="text-center space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            ${Icons.sliders('w-4 h-4')}
            <span>SYSTEM ARCHITECTURE & PROTOCOL</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            How SecureStego Works
          </h1>
          <p class="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto">
            A comprehensive dual-phase protocol converting sensitive plaintexts into AES-256-GCM ciphertexts and embedding them into the spatial domain of digital image pixels.
          </p>
        </div>

        <!-- SENDER SIDE FLOWCHART (Exact workflow from requirements) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-cyan-500/20 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center font-bold">
                TX
              </div>
              <div>
                <span class="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Phase 1</span>
                <h2 class="text-2xl font-bold text-slate-100">Sender Side Workflow</h2>
              </div>
            </div>
            <span class="text-xs font-mono text-slate-400 hidden sm:inline">From Plaintext to Stego Carrier</span>
          </div>

          <!-- Vertical / Horizontal Flowchart Cards -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
            
            <!-- Step 1 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-cyan-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-cyan-400 font-bold">01 / SENDER</span>
                ${Icons.terminal('w-5 h-5 text-cyan-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Secret Message</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Sender inputs confidential text (credentials, private keys, or communications) in the application.
              </p>
              <div class="text-[11px] font-mono text-slate-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                UTF-8 byte stream
              </div>
            </div>

            <!-- Step 2 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-cyan-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-cyan-400 font-bold">02 / SENDER</span>
                ${Icons.key('w-5 h-5 text-cyan-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Password Authentication</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Sender provides a strong passphrase. Salt (16B) is randomly generated via Web Crypto API.
              </p>
              <div class="text-[11px] font-mono text-cyan-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                PBKDF2-SHA256 (100k)
              </div>
            </div>

            <!-- Step 3 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-cyan-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-cyan-400 font-bold">03 / SENDER</span>
                ${Icons.lock('w-5 h-5 text-cyan-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">AES-256 Encryption</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                A 12-byte IV is generated. The message is encrypted into authenticated ciphertext with a 128-bit tag.
              </p>
              <div class="text-[11px] font-mono text-cyan-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                AES-256-GCM cipher
              </div>
            </div>

            <!-- Step 4 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-cyan-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-cyan-400 font-bold">04 / SENDER</span>
                ${Icons.shieldCheck('w-5 h-5 text-cyan-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Encrypted Ciphertext</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Ciphertext output is cryptographically indistinguishable from high-entropy true random noise.
              </p>
              <div class="text-[11px] font-mono text-cyan-400 bg-slate-950/80 p-2 rounded border border-slate-800 truncate">
                Hex: 4a9f12d8b...
              </div>
            </div>

            <!-- Step 5 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">05 / SENDER</span>
                ${Icons.binary('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Binary Conversion</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                The protocol prepends magic header 'STEG', version, salt, IV, and length, then serializes into bits.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800 truncate">
                Bits: 01010011 01010100...
              </div>
            </div>

            <!-- Step 6 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">06 / SENDER</span>
                ${Icons.sliders('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">LSB Image Embedding</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Bits are sequentially injected into the least significant bit of Red, Green, and Blue pixel values.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                (Channel & ~1) | bit
              </div>
            </div>

            <!-- Step 7 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">07 / SENDER</span>
                ${Icons.image('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Stego Image Generation</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                HTML5 Canvas reassembles the modified pixel buffer into a lossless 24-bit PNG image container.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                Lossless PNG Canvas
              </div>
            </div>

            <!-- Step 8 -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">08 / SENDER</span>
                ${Icons.download('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Download and Share</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Sender downloads the pristine PNG and shares it via email, chat, or storage without suspicion.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                stego_image.png
              </div>
            </div>

          </div>
        </section>

        <!-- RECEIVER SIDE FLOWCHART (Exact workflow from requirements) -->
        <section class="space-y-6">
          <div class="flex items-center justify-between border-b border-purple-500/20 pb-4">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center font-bold">
                RX
              </div>
              <div>
                <span class="text-xs font-mono uppercase tracking-widest text-purple-400 font-bold">Phase 2</span>
                <h2 class="text-2xl font-bold text-slate-100">Receiver Side Workflow</h2>
              </div>
            </div>
            <span class="text-xs font-mono text-slate-400 hidden sm:inline">From Stego Carrier to Plaintext</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            
            <!-- Rec Step 1 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-purple-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-purple-400 font-bold">01 / RECEIVER</span>
                ${Icons.upload('w-5 h-5 text-purple-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Upload Stego Image</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Receiver uploads the received stego image. HTML5 Canvas renders it in-memory without compression.
              </p>
              <div class="text-[11px] font-mono text-slate-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                Read pixel buffer [R,G,B,A]
              </div>
            </div>

            <!-- Rec Step 2 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-purple-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-purple-400 font-bold">02 / RECEIVER</span>
                ${Icons.binary('w-5 h-5 text-purple-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">LSB Data Extraction</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                LSB bits (bit 0) are extracted from R, G, B channels. Verifies 'STEG' magic signature and version.
              </p>
              <div class="text-[11px] font-mono text-purple-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                bit = channel & 1
              </div>
            </div>

            <!-- Rec Step 3 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-purple-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-purple-400 font-bold">03 / RECEIVER</span>
                ${Icons.layers('w-5 h-5 text-purple-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Encrypted Ciphertext</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Extracts the 16B salt, 12B IV, 4B length indicator, and isolates the raw ciphertext with its 128-bit tag.
              </p>
              <div class="text-[11px] font-mono text-purple-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                Payload + Salt + IV
              </div>
            </div>

            <!-- Rec Step 4 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-purple-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-purple-400 font-bold">04 / RECEIVER</span>
                ${Icons.key('w-5 h-5 text-purple-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Enter Password</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Receiver supplies shared passphrase. PBKDF2 derives the identical 256-bit AES key using the extracted salt.
              </p>
              <div class="text-[11px] font-mono text-purple-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                PBKDF2 Key Derivation
              </div>
            </div>

            <!-- Rec Step 5 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">05 / RECEIVER</span>
                ${Icons.shieldCheck('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">AES-256 Decryption</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Web Crypto decrypts using AES-GCM and verifies the 128-bit auth tag. Wrong passwords reject automatically.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                Tag validation (128-bit)
              </div>
            </div>

            <!-- Rec Step 6 -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-3 relative group hover:border-emerald-500/40 transition-all">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono text-emerald-400 font-bold">06 / RECEIVER</span>
                ${Icons.check('w-5 h-5 text-emerald-400')}
              </div>
              <h3 class="text-base font-bold text-slate-100">Original Secret Message</h3>
              <p class="text-xs text-slate-400 leading-relaxed">
                Plaintext UTF-8 string is decoded and presented to the receiver with a 1-click copy to clipboard.
              </p>
              <div class="text-[11px] font-mono text-emerald-400 bg-slate-950/80 p-2 rounded border border-slate-800">
                Verified Plaintext Output
              </div>
            </div>

          </div>
        </section>

        <!-- Interactive Bit-Level Simulator -->
        <section class="glass-panel p-8 rounded-3xl border-cyan-500/30 space-y-6">
          <div class="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span class="text-xs font-mono uppercase tracking-widest text-cyan-400 font-bold">Live Interactive Sandbox</span>
              <h3 class="text-xl font-bold text-slate-100">Bit-Level LSB Modification Simulator</h3>
            </div>
            <div class="text-xs font-mono text-slate-400">
              Type any ASCII character below to test live bit injection:
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            
            <!-- Controls -->
            <div class="space-y-4">
              <div>
                <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider mb-2">Test Character:</label>
                <div class="flex items-center gap-3">
                  <input type="text" id="sim-char-input" maxlength="1" value="S" 
                         class="w-16 text-center text-2xl font-bold bg-slate-950 border border-cyan-500/40 text-cyan-300 rounded-xl p-2 focus:outline-none focus:border-cyan-400 font-mono" />
                  <div class="text-xs text-slate-400 font-mono">
                    ASCII Code: <span id="sim-char-code" class="text-cyan-400 font-bold">83</span><br/>
                    Binary (8-bit): <span id="sim-char-bits" class="text-emerald-400 font-bold">01010011</span>
                  </div>
                </div>
              </div>

              <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
                <div class="text-slate-300 font-semibold flex items-center gap-2">
                  ${Icons.info('w-4 h-4 text-cyan-400')}
                  <span>Human Eye Threshold Verification:</span>
                </div>
                <p class="text-slate-400 leading-relaxed">
                  Notice the color swatches on the right. Even with 8 bits flipped across 3 RGB pixels, the color change is completely undetectable to the human visual cortex!
                </p>
              </div>
            </div>

            <!-- Color Swatches & Values Comparison -->
            <div class="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-4 font-mono text-xs">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2 text-slate-400">
                <span>Channel</span>
                <span>Original</span>
                <span>Bit</span>
                <span>Stego Result</span>
              </div>
              
              <div id="sim-channel-rows" class="space-y-2">
                <!-- Dynamically updated by setupListeners -->
              </div>

              <!-- Color Preview Box -->
              <div class="pt-4 border-t border-slate-800 flex items-center justify-around">
                <div class="text-center space-y-1.5">
                  <div id="sim-original-swatch" class="w-16 h-16 rounded-xl border border-slate-700 mx-auto shadow-inner" style="background-color: rgb(120, 80, 200);"></div>
                  <div class="text-[10px] text-slate-400">ORIGINAL COLOR</div>
                </div>
                <div class="text-slate-600 font-bold text-lg">≈</div>
                <div class="text-center space-y-1.5">
                  <div id="sim-stego-swatch" class="w-16 h-16 rounded-xl border border-slate-700 mx-auto shadow-inner" style="background-color: rgb(120, 81, 200);"></div>
                  <div class="text-[10px] text-emerald-400 font-semibold">STEGO COLOR</div>
                </div>
              </div>

            </div>

          </div>
        </section>

      </div>
    `;
  },

  setupListeners() {
    const input = document.getElementById('sim-char-input');
    const codeEl = document.getElementById('sim-char-code');
    const bitsEl = document.getElementById('sim-char-bits');
    const rowsEl = document.getElementById('sim-channel-rows');
    const origSwatch = document.getElementById('sim-original-swatch');
    const stegoSwatch = document.getElementById('sim-stego-swatch');

    if (!input || !rowsEl) return;

    const baseChannels = [
      { name: 'Pixel 1 Red', val: 120, tag: 'text-rose-400' },
      { name: 'Pixel 1 Green', val: 80, tag: 'text-emerald-400' },
      { name: 'Pixel 1 Blue', val: 200, tag: 'text-blue-400' },
      { name: 'Pixel 2 Red', val: 145, tag: 'text-rose-400' },
      { name: 'Pixel 2 Green', val: 92, tag: 'text-emerald-400' },
      { name: 'Pixel 2 Blue', val: 178, tag: 'text-blue-400' },
      { name: 'Pixel 3 Red', val: 210, tag: 'text-rose-400' },
      { name: 'Pixel 3 Green', val: 130, tag: 'text-emerald-400' }
    ];

    const updateSimulator = () => {
      const char = input.value || 'S';
      const code = char.charCodeAt(0);
      codeEl.textContent = code;
      const bits = code.toString(2).padStart(8, '0');
      bitsEl.textContent = bits;

      let html = '';
      let origR = baseChannels[0].val, origG = baseChannels[1].val, origB = baseChannels[2].val;
      let stegoR = 0, stegoG = 0, stegoB = 0;

      for (let i = 0; i < 8; i++) {
        const item = baseChannels[i];
        const bit = parseInt(bits[i], 10);
        const stegoVal = (item.val & 0xFE) | bit;

        if (i === 0) stegoR = stegoVal;
        if (i === 1) stegoG = stegoVal;
        if (i === 2) stegoB = stegoVal;

        html += `
          <div class="flex items-center justify-between py-1 text-slate-300">
            <span class="${item.tag} font-semibold">${item.name}</span>
            <span>${item.val}</span>
            <span class="text-emerald-400 font-bold">${bit}</span>
            <span class="${item.val !== stegoVal ? 'text-amber-300' : 'text-slate-300'} font-semibold">${stegoVal}</span>
          </div>
        `;
      }

      rowsEl.innerHTML = html;
      origSwatch.style.backgroundColor = `rgb(${origR}, ${origG}, ${origB})`;
      stegoSwatch.style.backgroundColor = `rgb(${stegoR}, ${stegoG}, ${stegoB})`;
    };

    input.addEventListener('input', () => {
      if (input.value.length === 0) input.value = 'A';
      updateSimulator();
    });

    updateSimulator();
  }
};
// --- End js/pages/HowItWorksPage.js ---


// --- Begin js/pages/HideMessagePage.js ---
/**
 * SecureStego - Hide Message Module (Core Module 1)
 * Fully functional interface for AES-256-GCM encryption and LSB steganography embedding.
 * 
 * 100% Client-Side. Never stores password or plaintext. Validates image capacity.
 */


const HideMessagePage = {
  // Module state
  carrierImage: null,      // Image element / canvas
  carrierImageData: null,  // ImageData
  carrierWidth: 0,
  carrierHeight: 0,
  carrierFileName: '',
  carrierFileSize: 0,

  encryptedData: null,     // { salt, iv, ciphertext, plaintextLength }
  stegoCanvas: null,       // Resulting stego canvas
  stegoDataUrl: null,      // PNG data URL

  render() {
    return `
      <div class="max-w-6xl mx-auto space-y-12 py-6">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono mb-2">
              ${Icons.lock('w-3.5 h-3.5')}
              <span>SENDER MODULE • AES-256-GCM + LSB</span>
            </div>
            <h1 class="text-3xl font-extrabold text-slate-100 tracking-tight">Hide Secret Message</h1>
            <p class="text-sm text-slate-400 mt-1">
              Encrypt your confidential text and embed it invisibly into carrier image pixels.
            </p>
          </div>

          <div class="flex items-center gap-3">
            <button id="reset-hide-form-btn" class="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-900/60 flex items-center gap-2 transition-all">
              ${Icons.refresh('w-3.5 h-3.5')}
              <span>Clear & Reset</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- LEFT COLUMN: Inputs & Controls (7 Cols) -->
          <div class="lg:col-span-7 space-y-8">
            
            <!-- STEP 1: Carrier Image Selection -->
            <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center">1</span>
                  <h3 class="text-base font-bold text-slate-100">Carrier Image</h3>
                </div>
                <span class="text-xs font-mono text-slate-400">PNG / JPG / WEBP</span>
              </div>

              <!-- Drag and drop zone -->
              <div id="drop-zone" class="border-2 border-dashed border-slate-700 hover:border-cyan-400/60 rounded-xl p-6 text-center cursor-pointer transition-all bg-slate-950/40 hover:bg-cyan-950/10 group">
                <input type="file" id="carrier-file-input" accept="image/png,image/jpeg,image/webp,image/bmp" class="hidden" />
                <div class="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                  <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-cyan-400/40 text-slate-400 group-hover:text-cyan-400 flex items-center justify-center transition-all">
                    ${Icons.upload('w-6 h-6')}
                  </div>
                  <div class="text-sm font-semibold text-slate-200 group-hover:text-cyan-300 transition-colors">
                    Click to browse or drag and drop image here
                  </div>
                  <p class="text-xs text-slate-400">
                    PNG recommended for best results. Images are processed locally in RAM.
                  </p>
                </div>
              </div>

              <!-- Quick sample presets -->
              <div class="space-y-2">
                <div class="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  ${Icons.sparkles('w-3.5 h-3.5 text-cyan-400')}
                  <span>Or use a 1-click cyber sample image:</span>
                </div>
                <div class="grid grid-cols-3 gap-2">
                  <button type="button" class="sample-preset-btn p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-cyan-400 text-xs text-slate-300 font-medium hover:text-cyan-300 transition-all text-center" data-preset="cyber-shield">
                    Cyber Shield (500x500)
                  </button>
                  <button type="button" class="sample-preset-btn p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-emerald-400 text-xs text-slate-300 font-medium hover:text-emerald-300 transition-all text-center" data-preset="matrix-grid">
                    Matrix Grid (600x450)
                  </button>
                  <button type="button" class="sample-preset-btn p-2 rounded-lg bg-slate-900/90 border border-slate-800 hover:border-purple-400 text-xs text-slate-300 font-medium hover:text-purple-300 transition-all text-center" data-preset="nebula-horizon">
                    Cosmic Nebula (540x540)
                  </button>
                </div>
              </div>

              <!-- Image Metadata Card (Shown after selection) -->
              <div id="image-metadata-card" class="hidden p-4 rounded-xl bg-slate-950/80 border border-cyan-500/30 space-y-2 font-mono text-xs">
                <div class="flex items-center justify-between text-slate-300">
                  <span class="text-slate-400">File:</span>
                  <span id="meta-filename" class="text-cyan-400 font-semibold truncate max-w-[200px]">-</span>
                </div>
                <div class="flex items-center justify-between text-slate-300">
                  <span class="text-slate-400">Dimensions:</span>
                  <span id="meta-dimensions" class="text-slate-200 font-semibold">-</span>
                </div>
                <div class="flex items-center justify-between text-slate-300">
                  <span class="text-slate-400">Total Pixels:</span>
                  <span id="meta-pixels" class="text-slate-200 font-semibold">-</span>
                </div>
                <div class="flex items-center justify-between text-slate-300">
                  <span class="text-slate-400">Carrier Raw Capacity:</span>
                  <span id="meta-capacity" class="text-emerald-400 font-bold">-</span>
                </div>
              </div>

            </div>

            <!-- STEP 2: Secret Message Input -->
            <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center">2</span>
                  <h3 class="text-base font-bold text-slate-100">Confidential Secret Message</h3>
                </div>
                <div class="text-xs font-mono text-slate-400">
                  Characters: <span id="char-count" class="text-cyan-400 font-bold">0</span> | 
                  Bytes: <span id="byte-count" class="text-emerald-400 font-bold">0</span>
                </div>
              </div>

              <div class="relative">
                <textarea id="secret-message-input" rows="5" 
                          placeholder="Type or paste your secret message here (credentials, crypto seeds, confidential notes, coordinates)..."
                          class="w-full p-4 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 text-sm font-sans resize-y leading-relaxed"></textarea>
              </div>

              <!-- Live Capacity Progress Bar -->
              <div class="space-y-1.5">
                <div class="flex items-center justify-between text-xs font-mono">
                  <span class="text-slate-400">Capacity Usage:</span>
                  <span id="capacity-usage-label" class="text-slate-300">0%</span>
                </div>
                <div class="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div id="capacity-progress-bar" class="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300" style="width: 0%"></div>
                </div>
                <div id="capacity-warning-msg" class="hidden text-xs text-rose-400 font-mono mt-1">
                  ⚠️ Message size exceeds image capacity! Please shorten message or use a larger carrier image.
                </div>
              </div>
            </div>

            <!-- STEP 3: Password Authentication -->
            <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-500/40 text-cyan-400 text-xs font-mono font-bold flex items-center justify-center">3</span>
                  <h3 class="text-base font-bold text-slate-100">Password Authentication</h3>
                </div>
                <span class="text-xs font-mono text-emerald-400">PBKDF2-SHA256 (100k)</span>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Password Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Secret Passphrase</label>
                  <div class="relative">
                    <input type="password" id="hide-password" placeholder="Enter encryption key" 
                           class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm pr-10" />
                    <button type="button" class="toggle-password-visibility absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" data-target="hide-password">
                      ${Icons.eye('w-4 h-4')}
                    </button>
                  </div>
                </div>

                <!-- Confirm Password Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Confirm Passphrase</label>
                  <div class="relative">
                    <input type="password" id="hide-password-confirm" placeholder="Re-enter passphrase" 
                           class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm pr-10" />
                    <button type="button" class="toggle-password-visibility absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300" data-target="hide-password-confirm">
                      ${Icons.eye('w-4 h-4')}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Password match indicator & strength -->
              <div class="flex items-center justify-between text-xs font-mono">
                <div id="password-match-indicator" class="text-slate-500">
                  Passphrases must match
                </div>
                <div id="password-strength-indicator" class="text-slate-500">
                  Strength: -
                </div>
              </div>
            </div>

            <!-- Action Buttons -->
            <div class="flex flex-col sm:flex-row gap-4 pt-2">
              <button id="encrypt-btn" class="flex-1 py-3.5 px-6 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-primary flex items-center justify-center gap-2">
                ${Icons.lock('w-4 h-4')}
                <span>1. Encrypt Message</span>
              </button>

              <button id="embed-btn" class="flex-1 py-3.5 px-6 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-success flex items-center justify-center gap-2">
                ${Icons.image('w-4 h-4')}
                <span>2. Hide Message In Image</span>
              </button>
            </div>

            <button id="one-click-hide-btn" class="w-full py-3 px-6 rounded-xl text-xs uppercase font-bold tracking-wider bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 transition-all flex items-center justify-center gap-2">
              ${Icons.zap('w-4 h-4 text-cyan-400')}
              <span>1-Click Encrypt & Hide</span>
            </button>

          </div>

          <!-- RIGHT COLUMN: Real-Time Previews & Results (5 Cols) -->
          <div class="lg:col-span-5 space-y-6">
            
            <!-- Carrier Preview Box -->
            <div class="glass-panel p-6 rounded-2xl border-slate-800 space-y-4">
              <div class="flex items-center justify-between">
                <h4 class="text-sm font-bold text-slate-200 flex items-center gap-2">
                  ${Icons.image('w-4 h-4 text-cyan-400')}
                  <span>Carrier Image Preview</span>
                </h4>
                <span id="carrier-status-tag" class="text-[11px] font-mono text-slate-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">No Image</span>
              </div>

              <div class="w-full aspect-square bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center relative">
                <canvas id="carrier-preview-canvas" class="max-w-full max-h-full object-contain hidden"></canvas>
                <div id="carrier-placeholder-view" class="text-center p-6 text-slate-600 space-y-2">
                  ${Icons.image('w-12 h-12 mx-auto text-slate-700')}
                  <p class="text-xs">Select or upload an image to view preview</p>
                </div>
              </div>
            </div>

            <!-- Cryptographic Breakdown Inspection Box -->
            <div id="crypto-breakdown-card" class="hidden glass-panel p-5 rounded-2xl border-cyan-500/30 space-y-3 font-mono text-xs">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="text-cyan-400 font-bold flex items-center gap-1.5">
                  ${Icons.shieldCheck('w-4 h-4')}
                  <span>AES-256-GCM METADATA</span>
                </span>
                <span class="text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded text-[10px]">ENCRYPTED</span>
              </div>
              <div class="space-y-1 text-slate-300">
                <div class="flex justify-between"><span class="text-slate-400">Salt (Hex):</span> <span id="crypto-salt-hex" class="text-cyan-300 truncate max-w-[170px]">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">IV (Hex):</span> <span id="crypto-iv-hex" class="text-cyan-300 truncate max-w-[170px]">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Ciphertext:</span> <span id="crypto-cipher-len" class="text-emerald-300">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Auth Tag:</span> <span class="text-purple-300">128-bit (16 Bytes)</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Payload Total:</span> <span id="crypto-payload-total" class="text-teal-300 font-bold">-</span></div>
              </div>
            </div>

            <!-- Stego Image Output Card (Shown after embedding) -->
            <div id="stego-result-card" class="hidden glass-panel-glow p-6 rounded-2xl space-y-4">
              <div class="flex items-center justify-between border-b border-emerald-500/30 pb-3">
                <div class="flex items-center gap-2">
                  <div class="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></div>
                  <h4 class="text-sm font-bold text-emerald-400">Stego Image Ready</h4>
                </div>
                <span class="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Lossless PNG</span>
              </div>

              <div class="w-full aspect-square bg-slate-950/80 border border-emerald-500/30 rounded-xl overflow-hidden flex items-center justify-center relative">
                <canvas id="stego-result-canvas" class="max-w-full max-h-full object-contain"></canvas>
              </div>

              <!-- Embedding statistics -->
              <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 space-y-1.5 font-mono text-xs">
                <div class="flex justify-between text-slate-300"><span class="text-slate-400">Bits Embedded:</span> <span id="stat-bits-embedded" class="text-emerald-400 font-bold">-</span></div>
                <div class="flex justify-between text-slate-300"><span class="text-slate-400">Modified Pixels:</span> <span id="stat-modified-pixels" class="text-cyan-300">-</span></div>
                <div class="flex justify-between text-slate-300"><span class="text-slate-400">Capacity Used:</span> <span id="stat-capacity-pct" class="text-purple-300">-</span></div>
              </div>

              <!-- Download Button -->
              <div class="space-y-2">
                <button id="download-stego-png-btn" class="w-full py-3.5 px-6 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-success flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                  ${Icons.download('w-4 h-4')}
                  <span>Download Stego Image (.png)</span>
                </button>

                <button id="test-extract-direct-btn" class="w-full py-2.5 px-4 rounded-xl text-xs font-mono text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 hover:border-cyan-400 bg-slate-900/60 transition-all flex items-center justify-center gap-2">
                  <span>Send to Extract Module for Testing</span>
                  ${Icons.arrowRight('w-3.5 h-3.5')}
                </button>
              </div>

            </div>

            <!-- Session Activity History Box (stores metadata only, no plaintexts/passwords) -->
            <div class="glass-panel p-4 rounded-2xl border-slate-800 space-y-3">
              <div class="flex items-center justify-between text-xs font-mono text-slate-400">
                <span class="flex items-center gap-1.5">
                  ${Icons.terminal('w-3.5 h-3.5')}
                  <span>Session History (Metadata Only)</span>
                </span>
                <span id="session-count-badge" class="text-cyan-400 font-bold">0 actions</span>
              </div>
              <div id="session-history-list" class="space-y-2 max-h-40 overflow-y-auto text-xs font-mono">
                <p class="text-slate-600 text-center py-2">No stego actions yet this session</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    `;
  },

  setupListeners() {
    const dropZone = document.getElementById('drop-zone');
    const fileInput = document.getElementById('carrier-file-input');
    const msgInput = document.getElementById('secret-message-input');
    const charCount = document.getElementById('char-count');
    const byteCount = document.getElementById('byte-count');
    const passInput = document.getElementById('hide-password');
    const passConfirm = document.getElementById('hide-password-confirm');
    const passMatch = document.getElementById('password-match-indicator');
    const passStrength = document.getElementById('password-strength-indicator');
    const encryptBtn = document.getElementById('encrypt-btn');
    const embedBtn = document.getElementById('embed-btn');
    const oneClickBtn = document.getElementById('one-click-hide-btn');
    const downloadBtn = document.getElementById('download-stego-png-btn');
    const directExtractBtn = document.getElementById('test-extract-direct-btn');
    const resetBtn = document.getElementById('reset-hide-form-btn');

    // 1. Password Visibility Toggle
    document.querySelectorAll('.toggle-password-visibility').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-target');
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const isPass = targetEl.type === 'password';
          targetEl.type = isPass ? 'text' : 'password';
          btn.innerHTML = isPass ? Icons.eyeOff('w-4 h-4') : Icons.eye('w-4 h-4');
        }
      });
    });

    // 2. Secret Message Character & Byte Counter + Capacity check
    msgInput.addEventListener('input', () => {
      const text = msgInput.value;
      const chars = text.length;
      const bytes = new TextEncoder().encode(text).length;
      charCount.textContent = chars.toLocaleString();
      byteCount.textContent = bytes.toLocaleString();
      this.updateCapacityMeter(bytes);
    });

    // 3. Password Strength and Match Indicators
    const checkPasswords = () => {
      const p1 = passInput.value;
      const p2 = passConfirm.value;

      if (!p1 && !p2) {
        passMatch.textContent = 'Passphrases must match';
        passMatch.className = 'text-slate-500';
        passStrength.textContent = 'Strength: -';
        passStrength.className = 'text-slate-500';
        return;
      }

      // Match check
      if (p1 === p2 && p1.length > 0) {
        passMatch.textContent = '✓ Passphrases match';
        passMatch.className = 'text-emerald-400 font-bold';
      } else {
        passMatch.textContent = '✗ Passphrases do not match';
        passMatch.className = 'text-rose-400';
      }

      // Strength check
      let score = 0;
      if (p1.length >= 8) score++;
      if (p1.length >= 12) score++;
      if (/[A-Z]/.test(p1)) score++;
      if (/[0-9]/.test(p1)) score++;
      if (/[^A-Za-z0-9]/.test(p1)) score++;

      if (score <= 2) {
        passStrength.textContent = 'Strength: Weak';
        passStrength.className = 'text-rose-400';
      } else if (score <= 4) {
        passStrength.textContent = 'Strength: Moderate';
        passStrength.className = 'text-amber-400';
      } else {
        passStrength.textContent = 'Strength: Strong (Optimal)';
        passStrength.className = 'text-emerald-400 font-bold';
      }
    };

    passInput.addEventListener('input', checkPasswords);
    passConfirm.addEventListener('input', checkPasswords);

    // 4. File Drop / Selection
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('border-cyan-400', 'bg-cyan-950/20');
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('border-cyan-400', 'bg-cyan-950/20');
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('border-cyan-400', 'bg-cyan-950/20');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        this.loadUploadedFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) {
        this.loadUploadedFile(fileInput.files[0]);
      }
    });

    // 5. Preset Sample Buttons
    document.querySelectorAll('.sample-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const presetId = btn.getAttribute('data-preset');
        this.loadSamplePreset(presetId);
      });
    });

    // 6. Action: Encrypt Message
    encryptBtn.addEventListener('click', async () => {
      await this.handleEncryptOnly();
    });

    // 7. Action: Embed in Image
    embedBtn.addEventListener('click', async () => {
      await this.handleEmbedOnly();
    });

    // 8. Action: 1-Click Encrypt & Hide
    oneClickBtn.addEventListener('click', async () => {
      const encrypted = await this.handleEncryptOnly();
      if (encrypted) {
        await this.handleEmbedOnly();
      }
    });

    // 9. Download Stego PNG
    downloadBtn.addEventListener('click', () => {
      this.handleDownloadStego();
    });

    // 10. Send to Extract Page
    directExtractBtn.addEventListener('click', () => {
      if (this.stegoCanvas) {
        window.activeSessionStego = {
          canvas: this.stegoCanvas,
          dataUrl: this.stegoDataUrl,
          fileName: 'stego_' + (this.carrierFileName || 'carrier.png')
        };
        Toast.info('Stego image transferred to Extract module.');
        window.navigateToPage('extract');
      }
    });

    // 11. Reset Form
    resetBtn.addEventListener('click', () => {
      this.resetForm();
      Toast.info('Hide message form cleared.');
    });

    // Pre-load Cyber Shield preset if no image loaded yet
    if (!this.carrierImage) {
      this.loadSamplePreset('cyber-shield');
    }
  },

  loadSamplePreset(presetId) {
    const preset = SampleImages.generate(presetId);
    this.carrierImage = preset.canvas;
    this.carrierImageData = preset.imageData;
    this.carrierWidth = preset.width;
    this.carrierHeight = preset.height;
    this.carrierFileName = preset.name;
    this.carrierFileSize = Math.round(preset.dataUrl.length * 0.75);

    this.displayCarrierInfo();
    Toast.success(`Loaded sample carrier: ${preset.title}`);
  },

  loadUploadedFile(file) {
    if (!file.type.startsWith('image/')) {
      Toast.error('Please upload a valid image file (PNG, JPG, WEBP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        this.carrierImage = canvas;
        this.carrierImageData = ctx.getImageData(0, 0, img.width, img.height);
        this.carrierWidth = img.width;
        this.carrierHeight = img.height;
        this.carrierFileName = file.name;
        this.carrierFileSize = file.size;

        this.displayCarrierInfo();
        Toast.success(`Uploaded ${file.name} (${img.width}x${img.height})`);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  displayCarrierInfo() {
    const metaCard = document.getElementById('image-metadata-card');
    const previewCanvas = document.getElementById('carrier-preview-canvas');
    const placeholder = document.getElementById('carrier-placeholder-view');
    const statusTag = document.getElementById('carrier-status-tag');

    if (!metaCard || !previewCanvas) return;

    metaCard.classList.remove('hidden');
    placeholder.classList.add('hidden');
    previewCanvas.classList.remove('hidden');

    document.getElementById('meta-filename').textContent = this.carrierFileName;
    document.getElementById('meta-dimensions').textContent = `${this.carrierWidth} × ${this.carrierHeight} px`;
    document.getElementById('meta-pixels').textContent = (this.carrierWidth * this.carrierHeight).toLocaleString() + ' px';

    const capacity = StegoEngine.calculateCapacity(this.carrierWidth, this.carrierHeight);
    document.getElementById('meta-capacity').textContent = `${capacity.totalBytes.toLocaleString()} Bytes (~${capacity.maxCharacters.toLocaleString()} chars)`;

    statusTag.textContent = `${this.carrierWidth}x${this.carrierHeight}`;
    statusTag.className = 'text-[11px] font-mono text-cyan-300 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/30';

    // Render preview
    previewCanvas.width = this.carrierWidth;
    previewCanvas.height = this.carrierHeight;
    const ctx = previewCanvas.getContext('2d');
    ctx.putImageData(this.carrierImageData, 0, 0);

    // Update capacity meter
    const msg = document.getElementById('secret-message-input').value;
    this.updateCapacityMeter(new TextEncoder().encode(msg).length);
  },

  updateCapacityMeter(msgByteCount) {
    if (!this.carrierWidth || !this.carrierHeight) return;

    const capacity = StegoEngine.calculateCapacity(this.carrierWidth, this.carrierHeight);
    const estimatedPayloadBytes = msgByteCount > 0 ? (StegoEngine.HEADER_SIZE + msgByteCount + 16) : 0;
    const pct = capacity.totalBytes > 0 ? Math.min(100, (estimatedPayloadBytes / capacity.totalBytes) * 100) : 0;

    const label = document.getElementById('capacity-usage-label');
    const bar = document.getElementById('capacity-progress-bar');
    const warn = document.getElementById('capacity-warning-msg');

    if (label && bar) {
      label.textContent = `${pct.toFixed(2)}% (${estimatedPayloadBytes.toLocaleString()} / ${capacity.totalBytes.toLocaleString()} B)`;
      bar.style.width = `${pct}%`;

      if (estimatedPayloadBytes > capacity.totalBytes) {
        bar.className = 'h-full bg-rose-500';
        warn.classList.remove('hidden');
      } else {
        bar.className = 'h-full bg-gradient-to-r from-cyan-400 to-emerald-400';
        warn.classList.add('hidden');
      }
    }
  },

  async handleEncryptOnly() {
    const plaintext = document.getElementById('secret-message-input').value;
    const pass1 = document.getElementById('hide-password').value;
    const pass2 = document.getElementById('hide-password-confirm').value;

    if (!plaintext || plaintext.trim().length === 0) {
      Toast.error('Please enter a secret message to encrypt.');
      return null;
    }
    if (!pass1) {
      Toast.error('Please enter an encryption passphrase.');
      return null;
    }
    if (pass1 !== pass2) {
      Toast.error('Passphrases do not match. Please verify both fields.');
      return null;
    }

    try {
      // Run AES-256-GCM encryption with PBKDF2
      const result = await CryptoEngine.encrypt(plaintext, pass1);
      this.encryptedData = result;

      // Show cryptographic metadata card
      const cryptoCard = document.getElementById('crypto-breakdown-card');
      cryptoCard.classList.remove('hidden');
      document.getElementById('crypto-salt-hex').textContent = CryptoEngine.toHex(result.salt);
      document.getElementById('crypto-iv-hex').textContent = CryptoEngine.toHex(result.iv);
      document.getElementById('crypto-cipher-len').textContent = `${result.ciphertext.length} Bytes (incl. 16B Auth Tag)`;
      document.getElementById('crypto-payload-total').textContent = `${StegoEngine.HEADER_SIZE + result.ciphertext.length} Bytes`;

      Toast.success('Message successfully encrypted with AES-256-GCM & PBKDF2!');
      return result;
    } catch (err) {
      Toast.error(`Encryption failed: ${err.message}`);
      return null;
    }
  },

  async handleEmbedOnly() {
    if (!this.carrierImageData) {
      Toast.error('Please select or upload a carrier image first.');
      return;
    }
    if (!this.encryptedData) {
      const encrypted = await this.handleEncryptOnly();
      if (!encrypted) return;
    }

    try {
      const { salt, iv, ciphertext } = this.encryptedData;
      // 1. Assemble binary payload: Magic + Version + Salt + IV + Length + Ciphertext
      const payload = StegoEngine.assemblePayload(salt, iv, ciphertext);

      // Clone image data so we do not mutate original carrier
      const canvas = document.createElement('canvas');
      canvas.width = this.carrierWidth;
      canvas.height = this.carrierHeight;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      ctx.putImageData(this.carrierImageData, 0, 0);
      const workingImageData = ctx.getImageData(0, 0, this.carrierWidth, this.carrierHeight);

      // 2. Perform LSB embedding
      const stegoResult = StegoEngine.embedPayload(workingImageData, payload);
      ctx.putImageData(stegoResult.modifiedImageData, 0, 0);

      this.stegoCanvas = canvas;
      this.stegoDataUrl = canvas.toDataURL('image/png');

      // 3. Render stego preview
      const resultCard = document.getElementById('stego-result-card');
      const resultCanvas = document.getElementById('stego-result-canvas');
      resultCard.classList.remove('hidden');

      resultCanvas.width = this.carrierWidth;
      resultCanvas.height = this.carrierHeight;
      const resCtx = resultCanvas.getContext('2d');
      resCtx.putImageData(stegoResult.modifiedImageData, 0, 0);

      document.getElementById('stat-bits-embedded').textContent = stegoResult.bitsEmbedded.toLocaleString() + ' bits';
      document.getElementById('stat-modified-pixels').textContent = stegoResult.modifiedPixels.toLocaleString() + ' px';
      document.getElementById('stat-capacity-pct').textContent = `${stegoResult.capacityUsedPct}%`;

      // Update session activity history (safe metadata only)
      this.addSessionLog({
        action: 'Hidden & Embedded',
        carrier: this.carrierFileName,
        dimensions: `${this.carrierWidth}x${this.carrierHeight}`,
        payloadSize: `${payload.length} B`,
        timestamp: new Date().toLocaleTimeString()
      });

      // Keep active session reference so Extract page can load it seamlessly
      window.activeSessionStego = {
        canvas: this.stegoCanvas,
        dataUrl: this.stegoDataUrl,
        fileName: 'stego_' + this.carrierFileName
      };

      Toast.success('Message embedded into image successfully! Ready for download.');
    } catch (err) {
      Toast.error(`Embedding failed: ${err.message}`);
    }
  },

  handleDownloadStego() {
    if (!this.stegoCanvas || !this.stegoDataUrl) {
      Toast.error('No stego image generated yet.');
      return;
    }

    const link = document.createElement('a');
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
    link.download = `stego_${timestamp}.png`;
    link.href = this.stegoDataUrl;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    Toast.success('Downloaded lossless PNG stego image!');
  },

  addSessionLog(entry) {
    if (!window.sessionLogs) window.sessionLogs = [];
    window.sessionLogs.unshift(entry);

    const list = document.getElementById('session-history-list');
    const badge = document.getElementById('session-count-badge');
    if (!list || !badge) return;

    badge.textContent = `${window.sessionLogs.length} action${window.sessionLogs.length === 1 ? '' : 's'}`;

    list.innerHTML = window.sessionLogs.map(log => `
      <div class="p-2 rounded bg-slate-950/70 border border-slate-800/80 flex items-center justify-between text-[11px]">
        <div>
          <span class="text-emerald-400 font-bold">${log.action}</span>
          <span class="text-slate-400 mx-1">•</span>
          <span class="text-slate-300">${log.carrier} (${log.payloadSize})</span>
        </div>
        <span class="text-slate-500">${log.timestamp}</span>
      </div>
    `).join('');
  },

  resetForm() {
    document.getElementById('secret-message-input').value = '';
    document.getElementById('hide-password').value = '';
    document.getElementById('hide-password-confirm').value = '';
    document.getElementById('char-count').textContent = '0';
    document.getElementById('byte-count').textContent = '0';
    document.getElementById('password-match-indicator').textContent = 'Passphrases must match';
    document.getElementById('password-match-indicator').className = 'text-slate-500';
    document.getElementById('password-strength-indicator').textContent = 'Strength: -';
    document.getElementById('crypto-breakdown-card').classList.add('hidden');
    document.getElementById('stego-result-card').classList.add('hidden');
    this.encryptedData = null;
    this.stegoCanvas = null;
    this.stegoDataUrl = null;
    this.updateCapacityMeter(0);
  }
};
// --- End js/pages/HideMessagePage.js ---


// --- Begin js/pages/ExtractMessagePage.js ---
/**
 * SecureStego - Extract Message Module (Core Module 2)
 * Fully functional interface for extracting hidden binary LSB payloads and AES-256-GCM decryption.
 * 
 * 100% Client-Side. Authentication tag verified. Error-handled.
 */


const ExtractMessagePage = {
  stegoCanvas: null,
  stegoImageData: null,
  stegoWidth: 0,
  stegoHeight: 0,
  stegoFileName: '',
  stegoFileSize: 0,

  extractedPayload: null, // { salt, iv, ciphertext, payloadLength }
  decryptedMessage: '',

  render() {
    return `
      <div class="max-w-6xl mx-auto space-y-12 py-6">
        
        <!-- Header -->
        <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-cyan-500/20 pb-6">
          <div>
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono mb-2">
              ${Icons.unlock('w-3.5 h-3.5')}
              <span>RECEIVER MODULE • LSB EXTRACTION + AES DECRYPT</span>
            </div>
            <h1 class="text-3xl font-extrabold text-slate-100 tracking-tight">Extract & Decrypt Message</h1>
            <p class="text-sm text-slate-400 mt-1">
              Extract confidential payloads from stego image pixels and authenticate with your secret passphrase.
            </p>
          </div>

          <div class="flex items-center gap-3">
            <button id="load-active-session-btn" class="px-4 py-2 rounded-xl text-xs font-mono text-cyan-300 hover:text-cyan-200 border border-cyan-500/30 hover:border-cyan-400 bg-slate-900/60 flex items-center gap-2 transition-all">
              ${Icons.sparkles('w-3.5 h-3.5 text-cyan-400')}
              <span>Load Last Created Stego Image</span>
            </button>
            <button id="reset-extract-form-btn" class="px-4 py-2 rounded-xl text-xs font-mono text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700 bg-slate-900/60 flex items-center gap-2 transition-all">
              ${Icons.refresh('w-3.5 h-3.5')}
              <span>Clear</span>
            </button>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- LEFT COLUMN: Stego Image Upload & Authentication (6 Cols) -->
          <div class="lg:col-span-6 space-y-8">
            
            <!-- Step 1: Upload Stego Image -->
            <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-400 text-xs font-mono font-bold flex items-center justify-center">1</span>
                  <h3 class="text-base font-bold text-slate-100">Upload Stego Image</h3>
                </div>
                <span class="text-xs font-mono text-slate-400">Lossless PNG</span>
              </div>

              <!-- Drop zone -->
              <div id="extract-drop-zone" class="border-2 border-dashed border-slate-700 hover:border-purple-400/60 rounded-xl p-6 text-center cursor-pointer transition-all bg-slate-950/40 hover:bg-purple-950/10 group">
                <input type="file" id="stego-file-input" accept="image/png,image/jpeg,image/webp,image/bmp" class="hidden" />
                <div class="flex flex-col items-center justify-center space-y-2 pointer-events-none">
                  <div class="w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-purple-400/40 text-slate-400 group-hover:text-purple-400 flex items-center justify-center transition-all">
                    ${Icons.upload('w-6 h-6')}
                  </div>
                  <div class="text-sm font-semibold text-slate-200 group-hover:text-purple-300 transition-colors">
                    Click to browse or drop stego image here
                  </div>
                  <p class="text-xs text-slate-400">
                    Supports SecureStego PNG files. Processed entirely in browser memory.
                  </p>
                </div>
              </div>

              <!-- Stego Preview & Metadata -->
              <div id="stego-preview-container" class="hidden space-y-3">
                <div class="w-full aspect-video bg-slate-950/80 border border-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
                  <canvas id="stego-input-preview-canvas" class="max-w-full max-h-full object-contain"></canvas>
                </div>

                <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5 font-mono text-xs">
                  <div class="flex justify-between text-slate-300"><span class="text-slate-400">File Name:</span> <span id="stego-meta-name" class="text-purple-300 truncate max-w-[200px]">-</span></div>
                  <div class="flex justify-between text-slate-300"><span class="text-slate-400">Resolution:</span> <span id="stego-meta-res" class="text-slate-200">-</span></div>
                  <div class="flex justify-between text-slate-300"><span class="text-slate-400">File Size:</span> <span id="stego-meta-size" class="text-slate-200">-</span></div>
                  <div class="flex justify-between text-slate-300"><span class="text-slate-400">Header Inspection:</span> <span id="stego-header-tag" class="text-slate-400">Pending</span></div>
                </div>
              </div>

            </div>

            <!-- Step 2: Passphrase Authentication -->
            <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-4">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2.5">
                  <span class="w-6 h-6 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-400 text-xs font-mono font-bold flex items-center justify-center">2</span>
                  <h3 class="text-base font-bold text-slate-100">Passphrase Authentication</h3>
                </div>
                <span class="text-xs font-mono text-emerald-400">GCM Tag Verification</span>
              </div>

              <div class="space-y-1.5">
                <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Decryption Passphrase</label>
                <div class="relative">
                  <input type="password" id="extract-password" placeholder="Enter the secret passphrase used during encryption" 
                         class="w-full p-3.5 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-purple-400 text-sm pr-10" />
                  <button type="button" class="toggle-extract-pass absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                    ${Icons.eye('w-4 h-4')}
                  </button>
                </div>
              </div>

              <p class="text-xs text-slate-400 leading-relaxed">
                AES-256-GCM uses the password to derive the key via PBKDF2. If the password is wrong, authentication tag verification will fail, guaranteeing zero unauthorized reads.
              </p>
            </div>

            <!-- Actions -->
            <div class="flex flex-col sm:flex-row gap-4">
              <button id="extract-metadata-btn" class="flex-1 py-3.5 px-4 rounded-xl text-xs uppercase font-bold tracking-wider bg-slate-900 hover:bg-slate-800 text-purple-300 border border-purple-500/40 hover:border-purple-400 transition-all flex items-center justify-center gap-2">
                ${Icons.binary('w-4 h-4')}
                <span>1. Inspect LSB Payload</span>
              </button>

              <button id="extract-decrypt-btn" class="flex-1 py-3.5 px-4 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-purple flex items-center justify-center gap-2">
                ${Icons.unlock('w-4 h-4')}
                <span>2. Extract & Decrypt</span>
              </button>
            </div>

          </div>

          <!-- RIGHT COLUMN: Extracted Metadata & Decrypted Message (6 Cols) -->
          <div class="lg:col-span-6 space-y-6">
            
            <!-- Metadata Breakdown Card -->
            <div id="extract-metadata-card" class="hidden glass-panel p-5 rounded-2xl border-purple-500/30 space-y-3 font-mono text-xs">
              <div class="flex items-center justify-between border-b border-slate-800 pb-2">
                <span class="text-purple-400 font-bold flex items-center gap-1.5">
                  ${Icons.shield('w-4 h-4')}
                  <span>DETECTED EMBEDDED METADATA</span>
                </span>
                <span id="meta-valid-badge" class="px-2 py-0.5 rounded text-[10px] font-bold">Valid Header</span>
              </div>
              <div class="space-y-1 text-slate-300">
                <div class="flex justify-between"><span class="text-slate-400">Signature:</span> <span class="text-emerald-400 font-bold">STEG (v1)</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Salt (Hex):</span> <span id="meta-salt-hex" class="text-purple-300 truncate max-w-[200px]">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">IV (Hex):</span> <span id="meta-iv-hex" class="text-purple-300 truncate max-w-[200px]">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Payload Length:</span> <span id="meta-cipher-len" class="text-cyan-300 font-bold">-</span></div>
                <div class="flex justify-between"><span class="text-slate-400">Integrity Tag:</span> <span class="text-emerald-400 font-bold">128-bit GCM Present</span></div>
              </div>
            </div>

            <!-- Decrypted Plaintext Terminal Card -->
            <div id="decrypted-result-card" class="hidden glass-panel-glow p-6 rounded-2xl space-y-4">
              <div class="flex items-center justify-between border-b border-emerald-500/30 pb-3">
                <div class="flex items-center gap-2">
                  <span class="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  <h4 class="text-sm font-bold text-emerald-400">Decryption Successful</h4>
                </div>
                <span id="decrypted-timestamp" class="text-[11px] font-mono text-slate-400">Verified</span>
              </div>

              <!-- Message container -->
              <div class="relative group">
                <div class="p-4 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 font-mono text-sm leading-relaxed whitespace-pre-wrap break-words min-h-[160px] max-h-[350px] overflow-y-auto selection:bg-cyan-500/30" id="decrypted-message-text"></div>
              </div>

              <!-- Character count & metrics -->
              <div class="flex items-center justify-between text-xs font-mono text-slate-400">
                <span>Length: <strong id="decrypted-char-count" class="text-cyan-300">0</strong> characters</span>
                <span class="text-emerald-400 flex items-center gap-1 font-semibold">
                  ${Icons.shieldCheck('w-3.5 h-3.5')} Authenticated Plaintext
                </span>
              </div>

              <!-- Copy button -->
              <button id="copy-message-btn" class="w-full py-3.5 px-6 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-success flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20">
                ${Icons.copy('w-4 h-4')}
                <span id="copy-btn-text">Copy Secret Message</span>
              </button>
            </div>

            <!-- Error Banner / Guide (Dynamic) -->
            <div id="extract-error-card" class="hidden p-5 rounded-2xl bg-rose-950/30 border border-rose-500/40 text-rose-200 space-y-2">
              <div class="flex items-center gap-2 text-rose-400 font-bold text-sm">
                ${Icons.alertCircle('w-5 h-5 shrink-0')}
                <span id="extract-error-title">Decryption Error</span>
              </div>
              <p id="extract-error-desc" class="text-xs text-rose-300 leading-relaxed font-sans"></p>
            </div>

            <!-- Receiver Instructions Box -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3 text-xs text-slate-400">
              <h5 class="text-slate-200 font-bold flex items-center gap-2">
                ${Icons.info('w-4 h-4 text-cyan-400')}
                <span>Receiver Verification Guide</span>
              </h5>
              <ul class="space-y-1.5 list-disc list-inside">
                <li>Ensure the stego image was not altered or compressed into a JPEG by chat/messaging apps.</li>
                <li>The passphrase must match the exact passphrase used when hiding the message.</li>
                <li>If the image is valid and the password is correct, the original plaintext will decrypt in milliseconds.</li>
              </ul>
            </div>

          </div>

        </div>

      </div>
    `;
  },

  setupListeners() {
    const dropZone = document.getElementById('extract-drop-zone');
    const fileInput = document.getElementById('stego-file-input');
    const passInput = document.getElementById('extract-password');
    const loadSessionBtn = document.getElementById('load-active-session-btn');
    const resetBtn = document.getElementById('reset-extract-form-btn');
    const inspectBtn = document.getElementById('extract-metadata-btn');
    const decryptBtn = document.getElementById('extract-decrypt-btn');
    const copyBtn = document.getElementById('copy-message-btn');

    // 1. Password Visibility Toggle
    document.querySelectorAll('.toggle-extract-pass').forEach(btn => {
      btn.addEventListener('click', () => {
        const isPass = passInput.type === 'password';
        passInput.type = isPass ? 'text' : 'password';
        btn.innerHTML = isPass ? Icons.eyeOff('w-4 h-4') : Icons.eye('w-4 h-4');
      });
    });

    // 2. Drop Zone & File Selection
    dropZone.addEventListener('click', () => fileInput.click());
    dropZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      dropZone.classList.add('border-purple-400', 'bg-purple-950/20');
    });
    dropZone.addEventListener('dragleave', () => {
      dropZone.classList.remove('border-purple-400', 'bg-purple-950/20');
    });
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault();
      dropZone.classList.remove('border-purple-400', 'bg-purple-950/20');
      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        this.loadUploadedFile(e.dataTransfer.files[0]);
      }
    });

    fileInput.addEventListener('change', () => {
      if (fileInput.files && fileInput.files[0]) {
        this.loadUploadedFile(fileInput.files[0]);
      }
    });

    // 3. Load Session Stego Image
    loadSessionBtn.addEventListener('click', () => {
      if (!window.activeSessionStego) {
        Toast.warning('No stego image has been generated in the Hide module yet. Try creating one first!');
        return;
      }

      const { canvas, fileName } = window.activeSessionStego;
      this.stegoCanvas = canvas;
      this.stegoWidth = canvas.width;
      this.stegoHeight = canvas.height;
      const ctx = canvas.getContext('2d', { willReadFrequently: true });
      this.stegoImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      this.stegoFileName = fileName;
      this.stegoFileSize = Math.round(canvas.toDataURL('image/png').length * 0.75);

      this.displayStegoImage();
      Toast.success('Loaded stego image from current session!');
    });

    // 4. Inspect LSB Metadata Only
    inspectBtn.addEventListener('click', () => {
      this.handleInspectHeader();
    });

    // 5. Extract & Decrypt Message
    decryptBtn.addEventListener('click', async () => {
      await this.handleExtractAndDecrypt();
    });

    // 6. Copy Message
    copyBtn.addEventListener('click', () => {
      if (!this.decryptedMessage) return;
      navigator.clipboard.writeText(this.decryptedMessage).then(() => {
        const textSpan = document.getElementById('copy-btn-text');
        textSpan.textContent = '✓ Copied to Clipboard!';
        Toast.success('Secret message copied to clipboard!');
        setTimeout(() => {
          textSpan.textContent = 'Copy Secret Message';
        }, 2500);
      }).catch(() => {
        Toast.error('Could not access clipboard.');
      });
    });

    // 7. Reset Form
    resetBtn.addEventListener('click', () => {
      this.resetForm();
      Toast.info('Extract module reset.');
    });

    // Check if session image is already waiting
    if (window.activeSessionStego && !this.stegoCanvas) {
      loadSessionBtn.click();
    }
  },

  loadUploadedFile(file) {
    if (!file.type.startsWith('image/')) {
      Toast.error('Please upload a valid PNG stego image.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        ctx.drawImage(img, 0, 0);

        this.stegoCanvas = canvas;
        this.stegoImageData = ctx.getImageData(0, 0, img.width, img.height);
        this.stegoWidth = img.width;
        this.stegoHeight = img.height;
        this.stegoFileName = file.name;
        this.stegoFileSize = file.size;

        this.displayStegoImage();
        Toast.success(`Loaded ${file.name}`);
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  },

  displayStegoImage() {
    const container = document.getElementById('stego-preview-container');
    const previewCanvas = document.getElementById('stego-input-preview-canvas');
    if (!container || !previewCanvas) return;

    container.classList.remove('hidden');
    document.getElementById('stego-meta-name').textContent = this.stegoFileName;
    document.getElementById('stego-meta-res').textContent = `${this.stegoWidth} × ${this.stegoHeight} px`;
    document.getElementById('stego-meta-size').textContent = `${(this.stegoFileSize / 1024).toFixed(1)} KB`;

    previewCanvas.width = this.stegoWidth;
    previewCanvas.height = this.stegoHeight;
    const ctx = previewCanvas.getContext('2d');
    ctx.putImageData(this.stegoImageData, 0, 0);

    // Auto-inspect header on load
    this.handleInspectHeader(false);
  },

  handleInspectHeader(showToasts = true) {
    if (!this.stegoImageData) {
      if (showToasts) Toast.error('Please upload or load a stego image first.');
      return null;
    }

    const inspection = StegoEngine.inspectHeader(this.stegoImageData);
    const headerTag = document.getElementById('stego-header-tag');
    const metaCard = document.getElementById('extract-metadata-card');
    const errCard = document.getElementById('extract-error-card');

    if (!inspection.hasHeader) {
      headerTag.textContent = '❌ No SecureStego Payload';
      headerTag.className = 'text-rose-400 font-bold';
      metaCard.classList.add('hidden');

      if (showToasts) {
        this.showError('No Hidden Message Detected', inspection.error);
        Toast.error(inspection.error);
      }
      return null;
    }

    // Valid header!
    headerTag.textContent = '✓ SecureStego v1 Detected';
    headerTag.className = 'text-emerald-400 font-bold';
    errCard.classList.add('hidden');
    metaCard.classList.remove('hidden');

    document.getElementById('meta-valid-badge').textContent = `v${inspection.version} Valid`;
    document.getElementById('meta-valid-badge').className = 'px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300';
    document.getElementById('meta-salt-hex').textContent = CryptoEngine.toHex(inspection.salt);
    document.getElementById('meta-iv-hex').textContent = CryptoEngine.toHex(inspection.iv);
    document.getElementById('meta-cipher-len').textContent = `${inspection.payloadLength} Bytes`;

    if (showToasts) {
      Toast.success(`Detected valid payload (${inspection.payloadLength} bytes). Ready to decrypt!`);
    }
    return inspection;
  },

  async handleExtractAndDecrypt() {
    const password = document.getElementById('extract-password').value;
    const errCard = document.getElementById('extract-error-card');
    const resultCard = document.getElementById('decrypted-result-card');

    if (!this.stegoImageData) {
      Toast.error('Please upload a stego image first.');
      return;
    }
    if (!password) {
      Toast.error('Please enter the decryption passphrase.');
      document.getElementById('extract-password').focus();
      return;
    }

    try {
      // 1. Extract LSB payload from image pixels
      const payloadData = StegoEngine.extractPayload(this.stegoImageData);
      this.extractedPayload = payloadData;

      // Update metadata card
      this.handleInspectHeader(false);

      // 2. Decrypt with AES-256-GCM using Web Crypto API
      const decryptedPlaintext = await CryptoEngine.decrypt(
        payloadData.ciphertext,
        password,
        payloadData.salt,
        payloadData.iv
      );

      this.decryptedMessage = decryptedPlaintext;

      // 3. Render decrypted result
      errCard.classList.add('hidden');
      resultCard.classList.remove('hidden');

      document.getElementById('decrypted-message-text').textContent = decryptedPlaintext;
      document.getElementById('decrypted-char-count').textContent = decryptedPlaintext.length.toLocaleString();
      document.getElementById('decrypted-timestamp').textContent = `Decrypted: ${new Date().toLocaleTimeString()}`;

      Toast.success('Message successfully decrypted and authenticated!');
    } catch (err) {
      resultCard.classList.add('hidden');
      this.showError('Authentication / Decryption Failed', err.message);
      Toast.error(err.message);
    }
  },

  showError(title, message) {
    const errCard = document.getElementById('extract-error-card');
    if (!errCard) return;

    errCard.classList.remove('hidden');
    document.getElementById('extract-error-title').textContent = title;
    document.getElementById('extract-error-desc').textContent = message;
  },

  resetForm() {
    this.stegoCanvas = null;
    this.stegoImageData = null;
    this.decryptedMessage = '';
    this.extractedPayload = null;

    document.getElementById('extract-password').value = '';
    document.getElementById('stego-preview-container').classList.add('hidden');
    document.getElementById('extract-metadata-card').classList.add('hidden');
    document.getElementById('decrypted-result-card').classList.add('hidden');
    document.getElementById('extract-error-card').classList.add('hidden');
  }
};
// --- End js/pages/ExtractMessagePage.js ---


// --- Begin js/pages/SecurityPage.js ---
/**
 * SecureStego - Security Analysis & Whitepaper Page
 * Deep dive into AES-256-GCM, PBKDF2, random salts/IVs, zero-knowledge processing, PNG vs JPEG, and threat modeling.
 */


const SecurityPage = {
  render() {
    return `
      <div class="max-w-5xl mx-auto space-y-16 py-6">
        
        <!-- Header -->
        <div class="text-center space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            ${Icons.shieldCheck('w-4 h-4')}
            <span>CRYPTOGRAPHIC SECURITY WHITEPAPER</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Security Architecture & Cryptanalysis
          </h1>
          <p class="text-base sm:text-lg text-slate-400 max-w-3xl mx-auto">
            A comprehensive evaluation of the cryptographic primitives, zero-knowledge client boundaries, and steganographic threat models implemented in SecureStego.
          </p>
        </div>

        <!-- Core Cryptographic Mechanisms Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <!-- Primitive 1: AES-256-GCM -->
          <div class="glass-panel p-6 rounded-2xl border-cyan-500/20 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-cyan-400 font-bold">PRIMITIVE 01</span>
              ${Icons.lock('w-5 h-5 text-cyan-400')}
            </div>
            <h3 class="text-lg font-bold text-slate-100">AES-256-GCM Authenticated Encryption</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              SecureStego utilizes the Advanced Encryption Standard in Galois/Counter Mode (AES-GCM). Unlike unauthenticated modes (e.g. CBC or CTR), GCM provides <strong>Authenticated Encryption with Associated Data (AEAD)</strong>.
            </p>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-cyan-300 space-y-1">
              <div>• 256-bit symmetric key space (1.15 × 10<sup>77</sup> keys)</div>
              <div>• 128-bit GMAC authentication tag (prevents bit-flipping attacks)</div>
              <div>• NIST SP 800-38D compliant standard</div>
            </div>
          </div>

          <!-- Primitive 2: PBKDF2 Key Derivation -->
          <div class="glass-panel p-6 rounded-2xl border-emerald-500/20 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-emerald-400 font-bold">PRIMITIVE 02</span>
              ${Icons.key('w-5 h-5 text-emerald-400')}
            </div>
            <h3 class="text-lg font-bold text-slate-100">PBKDF2 Password-Based Key Derivation</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Human passwords suffer from low entropy. SecureStego transforms passphrases into cryptographically strong 256-bit keys using PBKDF2 with HMAC-SHA-256 and <strong>100,000 iterations</strong>.
            </p>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-emerald-300 space-y-1">
              <div>• 100,000 SHA-256 hashing rounds to resist GPU/ASIC crackers</div>
              <div>• 16-byte (128-bit) unique cryptographic salt per payload</div>
              <div>• Completely defeats precomputed rainbow table attacks</div>
            </div>
          </div>

          <!-- Primitive 3: Cryptographic Salts and IVs -->
          <div class="glass-panel p-6 rounded-2xl border-purple-500/20 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-purple-400 font-bold">PRIMITIVE 03</span>
              ${Icons.sparkles('w-5 h-5 text-purple-400')}
            </div>
            <h3 class="text-lg font-bold text-slate-100">Cryptographic Nonces & Random Salts</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              Every encryption generates a fresh 16-byte random salt and a 12-byte random Initialization Vector (IV) via the operating system's CSPRNG (<code class="text-purple-300">window.crypto.getRandomValues</code>).
            </p>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-purple-300 space-y-1">
              <div>• Encrypting the exact same message twice produces different ciphertexts</div>
              <div>• IV reuse is mathematically eliminated</div>
              <div>• Zero predictable seed state</div>
            </div>
          </div>

          <!-- Primitive 4: Zero-Knowledge Client Boundaries -->
          <div class="glass-panel p-6 rounded-2xl border-teal-500/20 space-y-3">
            <div class="flex items-center justify-between">
              <span class="text-xs font-mono text-teal-400 font-bold">PRIMITIVE 04</span>
              ${Icons.cpu('w-5 h-5 text-teal-400')}
            </div>
            <h3 class="text-lg font-bold text-slate-100">Local Browser Processing (Zero Storage)</h3>
            <p class="text-xs text-slate-400 leading-relaxed">
              All computations execute strictly within the browser's volatile memory. Neither passwords, cryptographic keys, plaintexts, nor carrier images are stored in cookies, localStorage, or sent to any remote server.
            </p>
            <div class="p-3 rounded-lg bg-slate-950/80 border border-slate-800 text-[11px] font-mono text-teal-300 space-y-1">
              <div>• 0 network requests made during encryption or decryption</div>
              <div>• No server logs or transmission metadata generated</div>
              <div>• Complete client-side isolation</div>
            </div>
          </div>

        </div>

        <!-- PNG vs JPEG: Why Lossless is Mandatory -->
        <div class="glass-panel p-8 rounded-3xl border-slate-800 space-y-6">
          <div class="flex items-center gap-3">
            <div class="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400">
              ${Icons.layers('w-6 h-6')}
            </div>
            <div>
              <h3 class="text-2xl font-bold text-slate-100">Lossless PNG vs. Lossy JPEG Compression</h3>
              <p class="text-xs text-slate-400">Why carrier format selection is critical to steganographic survival</p>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-300">
            <!-- PNG Box -->
            <div class="p-5 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-emerald-400 font-bold text-sm">PNG (Portable Network Graphics)</span>
                <span class="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded font-mono">SUPPORTED</span>
              </div>
              <p class="leading-relaxed text-slate-300">
                PNG uses the <strong>Deflate lossless algorithm</strong> (combining LZ77 and Huffman coding). It compresses the file size without modifying a single bit of pixel color data. Every LSB injected into R, G, and B channels is preserved with 100% mathematical precision.
              </p>
              <div class="font-mono text-[11px] text-emerald-400">
                Pixel Byte: 201 → Saved as: 201 (Bit preserved)
              </div>
            </div>

            <!-- JPEG Box -->
            <div class="p-5 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-rose-400 font-bold text-sm">JPEG (Joint Photographic Experts Group)</span>
                <span class="text-[10px] bg-rose-500/20 text-rose-300 px-2 py-0.5 rounded font-mono">DESTRUCTIVE</span>
              </div>
              <p class="leading-relaxed text-slate-300">
                JPEG uses <strong>Discrete Cosine Transform (DCT) lossy compression</strong>. It discards high-frequency spatial color details that human eyes cannot notice. Because LSB data resides in high frequencies, JPEG compression rounds pixel values and instantly destroys the hidden payload.
              </p>
              <div class="font-mono text-[11px] text-rose-400">
                Pixel Byte: 201 → DCT Quantization → 204 (Bit destroyed)
              </div>
            </div>
          </div>
        </div>

        <!-- Threat Model & Defensive Measures -->
        <div class="space-y-6">
          <div class="border-b border-slate-800 pb-3">
            <h3 class="text-2xl font-bold text-slate-100">Threat Model & Attack Vector Analysis</h3>
            <p class="text-xs text-slate-400 mt-1">How SecureStego defends against adversarial attacks</p>
          </div>

          <div class="space-y-4 text-xs font-mono">
            
            <div class="glass-panel p-5 rounded-xl border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="text-sm font-bold text-slate-100">Threat: Adversary Intercepts Carrier Image in Transit</div>
                <div class="text-slate-400 font-sans">Attacker performs visual inspection and statistical checks.</div>
              </div>
              <div class="text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-lg border border-emerald-500/20 shrink-0 font-bold">
                ✓ DEFENDED: Image visually indistinguishable; < 0.4% pixel alteration.
              </div>
            </div>

            <div class="glass-panel p-5 rounded-xl border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="text-sm font-bold text-slate-100">Threat: Adversary Extracts Raw LSB Bitstream (Steganalysis)</div>
                <div class="text-slate-400 font-sans">Attacker writes an LSB extractor and reads raw bits.</div>
              </div>
              <div class="text-cyan-400 bg-cyan-500/10 px-3 py-1.5 rounded-lg border border-cyan-500/20 shrink-0 font-bold">
                ✓ DEFENDED: Extracted bits are AES-256-GCM ciphertext; cryptographically unbreakable without key.
              </div>
            </div>

            <div class="glass-panel p-5 rounded-xl border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="text-sm font-bold text-slate-100">Threat: Bit-Flipping / Ciphertext Tampering Attack</div>
                <div class="text-slate-400 font-sans">Attacker modifies bits inside the stego image to alter plaintext.</div>
              </div>
              <div class="text-purple-400 bg-purple-500/10 px-3 py-1.5 rounded-lg border border-purple-500/20 shrink-0 font-bold">
                ✓ DEFENDED: AES-GCM 128-bit authentication tag fails verification; execution halts.
              </div>
            </div>

            <div class="glass-panel p-5 rounded-xl border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div class="space-y-1">
                <div class="text-sm font-bold text-slate-100">Threat: Dictionary / Brute-Force Password Cracking</div>
                <div class="text-slate-400 font-sans">Attacker uses automated dictionaries to guess the password.</div>
              </div>
              <div class="text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20 shrink-0 font-bold">
                ✓ MITIGATED: 100,000 PBKDF2 rounds impose high computational cost per guess.
              </div>
            </div>

          </div>
        </div>

        <!-- Security Best Practices Callout -->
        <div class="p-6 rounded-2xl bg-cyan-950/20 border border-cyan-500/30 space-y-3">
          <div class="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            ${Icons.info('w-5 h-5')}
            <span>Operational Security Recommendations</span>
          </div>
          <ul class="space-y-2 text-xs text-slate-300 list-disc list-inside leading-relaxed">
            <li>Always transmit the stego image as an <strong>uncompressed file or document attachment</strong> (e.g. email attachment, Signal "file" mode, or cloud drive) to avoid messaging apps re-encoding the image as a lossy JPEG.</li>
            <li>Choose a passphrase of 12 or more characters containing upper and lower case letters, numbers, and symbols.</li>
            <li>Use carrier images with rich textures or visual entropy (such as detailed landscape, circuit, or city photos) rather than solid white or black images to minimize statistical steganalysis artifacts.</li>
          </ul>
        </div>

      </div>
    `;
  }
};
// --- End js/pages/SecurityPage.js ---


// --- Begin js/pages/ContactPage.js ---
/**
 * SecureStego - Contact Page
 * Developer placeholders, project description, and functional feedback form with validation.
 */


const ContactPage = {
  render() {
    return `
      <div class="max-w-5xl mx-auto space-y-16 py-6">
        
        <!-- Header -->
        <div class="text-center space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono">
            ${Icons.mail('w-4 h-4')}
            <span>COMMUNICATION & INQUIRIES</span>
          </div>
          <h1 class="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Contact & Developer Info
          </h1>
          <p class="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto">
            Get in touch regarding cryptographic audits, steganographic research, or system feedback.
          </p>
        </div>

        <!-- Project Summary Card -->
        <div class="glass-panel p-8 rounded-3xl border-cyan-500/20 space-y-4">
          <div class="flex items-center gap-3">
            <div class="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
              ${Icons.shieldCheck('w-6 h-6')}
            </div>
            <div>
              <h2 class="text-xl font-bold text-slate-100">Project: SecureStego</h2>
              <span class="text-xs font-mono text-cyan-400">AES-256 Encryption & LSB Digital Image Steganography</span>
            </div>
          </div>
          <p class="text-sm text-slate-300 leading-relaxed">
            SecureStego is an open-source cybersecurity project designed to demonstrate dual-layer defensive engineering by harmonizing mathematical AES-256-GCM authenticated encryption with Least Significant Bit (LSB) image steganography.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          <!-- LEFT: Developer Information Profiles (Editable Placeholders) (5 Cols) -->
          <div class="lg:col-span-5 space-y-6">
            <h3 class="text-lg font-bold text-slate-100 flex items-center gap-2">
              ${Icons.cpu('w-5 h-5 text-cyan-400')}
              <span>Developer Information</span>
            </h3>

            <!-- Profile 1 Placeholder -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-300 flex items-center justify-center font-bold font-mono">
                  DE
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-100">[Developer Name / Placeholder]</h4>
                  <div class="text-xs text-cyan-400 font-mono">Lead Cryptography Engineer</div>
                </div>
              </div>
              <p class="text-xs text-slate-400 leading-relaxed">
                Specializing in applied symmetric cryptography, Web Crypto API architectures, and zero-knowledge client frameworks.
              </p>
              <div class="text-xs font-mono text-slate-400 flex items-center gap-2 pt-1 border-t border-slate-800">
                ${Icons.mail('w-3.5 h-3.5 text-cyan-400')}
                <span>developer@securestego.local</span>
              </div>
            </div>

            <!-- Profile 2 Placeholder -->
            <div class="glass-panel p-5 rounded-2xl border-slate-800 space-y-3">
              <div class="flex items-center gap-3">
                <div class="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 flex items-center justify-center font-bold font-mono">
                  SE
                </div>
                <div>
                  <h4 class="text-sm font-bold text-slate-100">[Security Researcher Placeholder]</h4>
                  <div class="text-xs text-emerald-400 font-mono">Steganography & Image Processing</div>
                </div>
              </div>
              <p class="text-xs text-slate-400 leading-relaxed">
                Focused on spatial domain pixel embedding algorithms, entropy distribution, and steganalysis defense.
              </p>
              <div class="text-xs font-mono text-slate-400 flex items-center gap-2 pt-1 border-t border-slate-800">
                ${Icons.mail('w-3.5 h-3.5 text-emerald-400')}
                <span>research@securestego.local</span>
              </div>
            </div>

            <!-- Official Inquiry Placeholder -->
            <div class="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <div class="text-slate-300 font-semibold font-mono text-[11px] uppercase tracking-wider text-cyan-400">
                Security Disclosures & Academic Review
              </div>
              <p class="text-slate-400">
                For peer review submissions, vulnerability notifications, or classroom demonstrations:
              </p>
              <div class="font-mono text-slate-300">
                security-advisory@securestego.local
              </div>
            </div>

          </div>

          <!-- RIGHT: Interactive Feedback Form (7 Cols) -->
          <div class="lg:col-span-7">
            <div class="glass-panel p-8 rounded-3xl border-cyan-500/20 space-y-6">
              <div class="space-y-1">
                <h3 class="text-xl font-bold text-slate-100 flex items-center gap-2">
                  ${Icons.send('w-5 h-5 text-emerald-400')}
                  <span>Submit Feedback or Inquiry</span>
                </h3>
                <p class="text-xs text-slate-400">
                  Fill out the form below. Client validation ensures completeness before submission.
                </p>
              </div>

              <form id="contact-feedback-form" class="space-y-4">
                
                <!-- Name Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Your Name <span class="text-rose-400">*</span></label>
                  <input type="text" id="contact-name" placeholder="Alice Johnson" required
                         class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm" />
                </div>

                <!-- Email Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Email Address <span class="text-rose-400">*</span></label>
                  <input type="email" id="contact-email" placeholder="alice@example.com" required
                         class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm" />
                </div>

                <!-- Category Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Category</label>
                  <select id="contact-category" class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm font-sans">
                    <option value="feedback">General System Feedback</option>
                    <option value="security">Security / Cryptanalysis Inquiry</option>
                    <option value="feature">Feature Suggestion</option>
                    <option value="academic">Academic & Classroom Usage</option>
                  </select>
                </div>

                <!-- Message Field -->
                <div class="space-y-1.5">
                  <label class="block text-xs font-mono text-slate-300 uppercase tracking-wider">Message <span class="text-rose-400">*</span></label>
                  <textarea id="contact-message" rows="4" placeholder="Your thoughts, questions, or test results..." required
                            class="w-full p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-slate-200 focus:outline-none focus:border-cyan-400 text-sm resize-y leading-relaxed"></textarea>
                </div>

                <!-- Submit Button -->
                <button type="submit" class="w-full py-3.5 px-6 rounded-xl text-xs uppercase font-bold tracking-wider btn-cyber-primary flex items-center justify-center gap-2">
                  ${Icons.send('w-4 h-4')}
                  <span>Send Message</span>
                </button>

              </form>

              <!-- Form Confirmation Banner -->
              <div id="contact-success-banner" class="hidden p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 space-y-1 text-xs">
                <div class="flex items-center gap-2 font-bold">
                  ${Icons.check('w-4 h-4 text-emerald-400')}
                  <span>Inquiry Dispatched Successfully</span>
                </div>
                <p class="text-slate-300 font-sans">
                  Thank you! Your feedback has been recorded in the local session repository.
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    `;
  },

  setupListeners() {
    const form = document.getElementById('contact-feedback-form');
    const banner = document.getElementById('contact-success-banner');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const category = document.getElementById('contact-category').value;
      const message = document.getElementById('contact-message').value.trim();

      if (!name || !email || !message) {
        Toast.error('Please complete all required fields.');
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        Toast.error('Please enter a valid email address.');
        return;
      }

      // Record feedback in session state
      if (!window.sessionFeedbacks) window.sessionFeedbacks = [];
      window.sessionFeedbacks.push({ name, email, category, message, timestamp: new Date().toISOString() });

      banner.classList.remove('hidden');
      form.reset();
      Toast.success(`Thank you ${name}! Your feedback was received.`);

      setTimeout(() => {
        banner.classList.add('hidden');
      }, 7000);
    });
  }
};
// --- End js/pages/ContactPage.js ---


// --- Begin js/app.js ---
/**
 * SecureStego - Main Application Orchestrator
 * Client-Side Router, State Management, Theme Controller, and Page Lifecycle Coordinator.
 */



class App {
  constructor() {
    this.activePage = 'home';
    this.isDarkMode = true;
    this.scanlinesActive = false;
    this.sessionLogs = [];

    // Global session state
    window.sessionLogs = [];
    window.sessionFeedbacks = [];
    window.activeSessionStego = null; // Holds last created stego image { canvas, dataUrl, fileName }
  }

  init() {
    // Check saved theme preferences
    const savedTheme = localStorage.getItem('securestego_theme');
    if (savedTheme === 'light') {
      this.isDarkMode = false;
    }
    this.applyTheme();

    // Check URL Hash for initial route
    const hash = window.location.hash.replace('#', '') || 'home';
    this.activePage = this.validateRoute(hash);

    // Initial render
    this.render();

    // Setup global listeners (hash change, nav clicks)
    window.addEventListener('hashchange', () => {
      const newRoute = window.location.hash.replace('#', '') || 'home';
      this.navigateTo(newRoute);
    });

    // Expose global navigator
    window.navigateToPage = (pageId) => this.navigateTo(pageId);

    console.log('%c[SecureStego] Initialized: 100% Client-Side AES-256-GCM + LSB Platform', 'color: #00f0ff; font-weight: bold;');
  }

  validateRoute(route) {
    const validRoutes = ['home', 'about', 'how-it-works', 'hide', 'extract', 'security', 'contact'];
    return validRoutes.includes(route) ? route : 'home';
  }

  navigateTo(pageId) {
    const valid = this.validateRoute(pageId);
    if (valid !== this.activePage) {
      this.activePage = valid;
      window.location.hash = valid;
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  applyTheme() {
    const root = document.documentElement;
    const body = document.body;

    if (this.isDarkMode) {
      root.classList.remove('light');
      root.classList.add('dark');
      body.classList.remove('light');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      body.classList.remove('dark');
      body.classList.add('light');
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('securestego_theme', this.isDarkMode ? 'dark' : 'light');
    this.applyTheme();
    this.render();
    Toast.info(`Switched to ${this.isDarkMode ? 'Cyber Dark' : 'Clean Light'} theme`);
  }

  toggleScanlines() {
    this.scanlinesActive = !this.scanlinesActive;
    const body = document.body;
    if (this.scanlinesActive) {
      body.classList.add('scanlines-overlay');
      Toast.info('CRT Cyber Scanlines Activated');
    } else {
      body.classList.remove('scanlines-overlay');
      Toast.info('CRT Scanlines Deactivated');
    }
    this.renderHeaderControls();
  }

  render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    // Render Page Component based on activePage
    let pageHtml = '';
    switch (this.activePage) {
      case 'home':
        pageHtml = HomePage.render();
        break;
      case 'about':
        pageHtml = AboutPage.render();
        break;
      case 'how-it-works':
        pageHtml = HowItWorksPage.render();
        break;
      case 'hide':
        pageHtml = HideMessagePage.render();
        break;
      case 'extract':
        pageHtml = ExtractMessagePage.render();
        break;
      case 'security':
        pageHtml = SecurityPage.render();
        break;
      case 'contact':
        pageHtml = ContactPage.render();
        break;
      default:
        pageHtml = HomePage.render();
    }

    appEl.innerHTML = `
      <div class="min-h-screen flex flex-col justify-between cyber-grid-bg transition-colors duration-300">
        <!-- Responsive Navbar -->
        ${Navbar.render(this.activePage, this.isDarkMode, this.scanlinesActive, !!window.activeSessionStego)}

        <!-- Main Content Viewport -->
        <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
          ${pageHtml}
        </main>

        <!-- Global Footer -->
        ${Footer.render()}
      </div>
    `;

    // Attach listeners
    this.attachNavbarListeners();
    this.attachPageListeners();
  }

  renderHeaderControls() {
    // Quick rerender of navbar without losing state
    const navEl = document.querySelector('nav');
    if (navEl) {
      navEl.outerHTML = Navbar.render(this.activePage, this.isDarkMode, this.scanlinesActive, !!window.activeSessionStego);
      this.attachNavbarListeners();
    }
  }

  attachNavbarListeners() {
    // Navigation link clicks
    document.querySelectorAll('.nav-link, .nav-link-mobile, .nav-brand').forEach(link => {
      link.addEventListener('click', (e) => {
        const page = link.getAttribute('data-page');
        if (page) {
          e.preventDefault();
          this.navigateTo(page);
          // Close mobile menu if open
          const mobileMenu = document.getElementById('mobile-menu');
          if (mobileMenu) mobileMenu.classList.add('hidden');
        }
      });
    });

    // Theme toggle buttons
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Scanlines toggle button
    const scanBtn = document.getElementById('toggle-scanlines-btn');
    if (scanBtn) {
      scanBtn.addEventListener('click', () => this.toggleScanlines());
    }

    // Mobile menu hamburger toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuToggle && mobileMenu) {
      mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }

  attachPageListeners() {
    switch (this.activePage) {
      case 'home':
        HomePage.setupListeners();
        break;
      case 'how-it-works':
        HowItWorksPage.setupListeners();
        break;
      case 'hide':
        HideMessagePage.setupListeners();
        break;
      case 'extract':
        ExtractMessagePage.setupListeners();
        break;
      case 'contact':
        ContactPage.setupListeners();
        break;
    }
  }
}

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
// --- End js/app.js ---


  // Global attachments for browser inspection & tests
  window.CryptoEngine = CryptoEngine;
  window.StegoEngine = StegoEngine;
  window.SampleImages = SampleImages;
  window.Toast = Toast;
  window.Icons = Icons;
  window.Navbar = Navbar;
  window.Footer = Footer;
  window.HomePage = HomePage;
  window.AboutPage = AboutPage;
  window.HowItWorksPage = HowItWorksPage;
  window.HideMessagePage = HideMessagePage;
  window.ExtractMessagePage = ExtractMessagePage;
  window.SecurityPage = SecurityPage;
  window.ContactPage = ContactPage;

})();