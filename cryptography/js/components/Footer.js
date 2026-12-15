/**
 * SecureStego - Footer Component
 */

import { Icons } from './Icons.js';

export const Footer = {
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
