/**
 * SecureStego - How It Works Page
 * Detailed animated visual flowcharts for Sender Side and Receiver Side, plus interactive bit-level demo.
 */

import { Icons } from '../components/Icons.js';

export const HowItWorksPage = {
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
