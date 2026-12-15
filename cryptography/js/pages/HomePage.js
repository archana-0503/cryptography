/**
 * SecureStego - Home Page
 * Attractive cybersecurity landing page with hero, animated illustration, key features, and specs.
 */

import { Icons } from '../components/Icons.js';

export const HomePage = {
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
