/**
 * SecureStego - Contact Page
 * Developer placeholders, project description, and functional feedback form with validation.
 */

import { Icons } from '../components/Icons.js';
import { Toast } from '../components/Toast.js';

export const ContactPage = {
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
