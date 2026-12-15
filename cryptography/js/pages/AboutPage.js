/**
 * SecureStego - About Project Page
 * Comprehensive, clear educational breakdown of AES Encryption, LSB Steganography, Objectives, and Advantages.
 */

import { Icons } from '../components/Icons.js';

export const AboutPage = {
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
