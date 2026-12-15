/**
 * SecureStego - Security Analysis & Whitepaper Page
 * Deep dive into AES-256-GCM, PBKDF2, random salts/IVs, zero-knowledge processing, PNG vs JPEG, and threat modeling.
 */

import { Icons } from '../components/Icons.js';

export const SecurityPage = {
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
