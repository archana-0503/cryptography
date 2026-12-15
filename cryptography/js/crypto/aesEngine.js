/**
 * SecureStego - Cryptographic Engine
 * Implements military-grade AES-256-GCM authenticated encryption and PBKDF2 key derivation
 * using the native Web Crypto API (window.crypto.subtle).
 * 
 * Zero external dependencies. Zero network transmission. 100% Client-Side.
 */

export const CryptoEngine = {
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
