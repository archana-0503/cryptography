/**
 * SecureStego - Hide Message Module (Core Module 1)
 * Fully functional interface for AES-256-GCM encryption and LSB steganography embedding.
 * 
 * 100% Client-Side. Never stores password or plaintext. Validates image capacity.
 */

import { Icons } from '../components/Icons.js';
import { Toast } from '../components/Toast.js';
import { CryptoEngine } from '../crypto/aesEngine.js';
import { StegoEngine } from '../stego/lsbEngine.js';
import { SampleImages } from '../components/SampleImages.js';

export const HideMessagePage = {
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
