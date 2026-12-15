/**
 * SecureStego - Main Application Orchestrator
 * Client-Side Router, State Management, Theme Controller, and Page Lifecycle Coordinator.
 */

import { Navbar } from './components/Navbar.js';
import { Footer } from './components/Footer.js';
import { Toast } from './components/Toast.js';

import { HomePage } from './pages/HomePage.js';
import { AboutPage } from './pages/AboutPage.js';
import { HowItWorksPage } from './pages/HowItWorksPage.js';
import { HideMessagePage } from './pages/HideMessagePage.js';
import { ExtractMessagePage } from './pages/ExtractMessagePage.js';
import { SecurityPage } from './pages/SecurityPage.js';
import { ContactPage } from './pages/ContactPage.js';

class App {
  constructor() {
    this.activePage = 'home';
    this.isDarkMode = true;
    this.scanlinesActive = false;
    this.sessionLogs = [];

    // Global session state
    window.sessionLogs = [];
    window.sessionFeedbacks = [];
    window.activeSessionStego = null; // Holds last created stego image { canvas, dataUrl, fileName }
  }

  init() {
    // Check saved theme preferences
    const savedTheme = localStorage.getItem('securestego_theme');
    if (savedTheme === 'light') {
      this.isDarkMode = false;
    }
    this.applyTheme();

    // Check URL Hash for initial route
    const hash = window.location.hash.replace('#', '') || 'home';
    this.activePage = this.validateRoute(hash);

    // Initial render
    this.render();

    // Setup global listeners (hash change, nav clicks)
    window.addEventListener('hashchange', () => {
      const newRoute = window.location.hash.replace('#', '') || 'home';
      this.navigateTo(newRoute);
    });

    // Expose global navigator
    window.navigateToPage = (pageId) => this.navigateTo(pageId);

    console.log('%c[SecureStego] Initialized: 100% Client-Side AES-256-GCM + LSB Platform', 'color: #00f0ff; font-weight: bold;');
  }

  validateRoute(route) {
    const validRoutes = ['home', 'about', 'how-it-works', 'hide', 'extract', 'security', 'contact'];
    return validRoutes.includes(route) ? route : 'home';
  }

  navigateTo(pageId) {
    const valid = this.validateRoute(pageId);
    if (valid !== this.activePage) {
      this.activePage = valid;
      window.location.hash = valid;
      this.render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  applyTheme() {
    const root = document.documentElement;
    const body = document.body;

    if (this.isDarkMode) {
      root.classList.remove('light');
      root.classList.add('dark');
      body.classList.remove('light');
      body.classList.add('dark');
    } else {
      root.classList.remove('dark');
      root.classList.add('light');
      body.classList.remove('dark');
      body.classList.add('light');
    }
  }

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('securestego_theme', this.isDarkMode ? 'dark' : 'light');
    this.applyTheme();
    this.render();
    Toast.info(`Switched to ${this.isDarkMode ? 'Cyber Dark' : 'Clean Light'} theme`);
  }

  toggleScanlines() {
    this.scanlinesActive = !this.scanlinesActive;
    const body = document.body;
    if (this.scanlinesActive) {
      body.classList.add('scanlines-overlay');
      Toast.info('CRT Cyber Scanlines Activated');
    } else {
      body.classList.remove('scanlines-overlay');
      Toast.info('CRT Scanlines Deactivated');
    }
    this.renderHeaderControls();
  }

  render() {
    const appEl = document.getElementById('app');
    if (!appEl) return;

    // Render Page Component based on activePage
    let pageHtml = '';
    switch (this.activePage) {
      case 'home':
        pageHtml = HomePage.render();
        break;
      case 'about':
        pageHtml = AboutPage.render();
        break;
      case 'how-it-works':
        pageHtml = HowItWorksPage.render();
        break;
      case 'hide':
        pageHtml = HideMessagePage.render();
        break;
      case 'extract':
        pageHtml = ExtractMessagePage.render();
        break;
      case 'security':
        pageHtml = SecurityPage.render();
        break;
      case 'contact':
        pageHtml = ContactPage.render();
        break;
      default:
        pageHtml = HomePage.render();
    }

    appEl.innerHTML = `
      <div class="min-h-screen flex flex-col justify-between cyber-grid-bg transition-colors duration-300">
        <!-- Responsive Navbar -->
        ${Navbar.render(this.activePage, this.isDarkMode, this.scanlinesActive, !!window.activeSessionStego)}

        <!-- Main Content Viewport -->
        <main class="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
          ${pageHtml}
        </main>

        <!-- Global Footer -->
        ${Footer.render()}
      </div>
    `;

    // Attach listeners
    this.attachNavbarListeners();
    this.attachPageListeners();
  }

  renderHeaderControls() {
    // Quick rerender of navbar without losing state
    const navEl = document.querySelector('nav');
    if (navEl) {
      navEl.outerHTML = Navbar.render(this.activePage, this.isDarkMode, this.scanlinesActive, !!window.activeSessionStego);
      this.attachNavbarListeners();
    }
  }

  attachNavbarListeners() {
    // Navigation link clicks
    document.querySelectorAll('.nav-link, .nav-link-mobile, .nav-brand').forEach(link => {
      link.addEventListener('click', (e) => {
        const page = link.getAttribute('data-page');
        if (page) {
          e.preventDefault();
          this.navigateTo(page);
          // Close mobile menu if open
          const mobileMenu = document.getElementById('mobile-menu');
          if (mobileMenu) mobileMenu.classList.add('hidden');
        }
      });
    });

    // Theme toggle buttons
    const themeBtn = document.getElementById('theme-toggle-btn');
    if (themeBtn) {
      themeBtn.addEventListener('click', () => this.toggleTheme());
    }

    const mobileThemeBtn = document.getElementById('mobile-theme-toggle');
    if (mobileThemeBtn) {
      mobileThemeBtn.addEventListener('click', () => this.toggleTheme());
    }

    // Scanlines toggle button
    const scanBtn = document.getElementById('toggle-scanlines-btn');
    if (scanBtn) {
      scanBtn.addEventListener('click', () => this.toggleScanlines());
    }

    // Mobile menu hamburger toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenuToggle && mobileMenu) {
      mobileMenuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
      });
    }
  }

  attachPageListeners() {
    switch (this.activePage) {
      case 'home':
        HomePage.setupListeners();
        break;
      case 'how-it-works':
        HowItWorksPage.setupListeners();
        break;
      case 'hide':
        HideMessagePage.setupListeners();
        break;
      case 'extract':
        ExtractMessagePage.setupListeners();
        break;
      case 'contact':
        ContactPage.setupListeners();
        break;
    }
  }
}

// Bootstrap on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  const app = new App();
  app.init();
});
