/**
 * SecureStego - Extract Message Module (Core Module 2)
 * Fully functional interface for extracting hidden binary LSB payloads and AES-256-GCM decryption.
 * 
 * 100% Client-Side. Authentication tag verified. Error-handled.
 */

import { Icons } from '../components/Icons.js';
import { Toast } from '../components/Toast.js';
import { CryptoEngine } from '../crypto/aesEngine.js';
import { StegoEngine } from '../stego/lsbEngine.js';

export const ExtractMessagePage = {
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
