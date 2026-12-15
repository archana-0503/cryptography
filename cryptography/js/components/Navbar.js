/**
 * SecureStego - Navigation Bar Component
 * Responsive cybersecurity-themed navbar with logo, 7 menu links, theme toggle, and mobile menu.
 */

import { Icons } from './Icons.js';

export const Navbar = {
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
