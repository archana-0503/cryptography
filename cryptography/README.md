# SecureStego - Secure Data Hiding Using AES Encryption & LSB Steganography

A modern, responsive, military-grade web application combining authenticated **AES-256-GCM encryption** with spatial **Least Significant Bit (LSB) image steganography**.

Built with modern web standards, the Web Crypto API, HTML5 Canvas, and Tailwind CSS. **100% Client-Side. Zero Server Storage. Plausible Deniability.**

---

## 🛡️ Table of Contents

1. [Project Overview](#project-overview)
2. [Dual-Layer Security Architecture](#dual-layer-security-architecture)
3. [Cryptographic & Steganographic Protocol](#cryptographic--steganographic-protocol)
4. [Key Features](#key-features)
5. [Modules & Pages](#modules--pages)
6. [Technology Stack](#technology-stack)
7. [Installation & Running Guide](#installation--running-guide)
8. [Threat Model & Security Limitations](#threat-model--security-limitations)
9. [Mathematical Model](#mathematical-model)
10. [Academic & Research Context](#academic--research-context)

---

## 🚀 Project Overview

The objective of **SecureStego** is to provide an unbreakable layer of confidentiality and transmission security by encrypting sensitive text messages with AES-256-GCM and embedding the resulting authenticated ciphertext inside the least significant bits of digital image pixels.

### Why Dual-Layer Security?

* **Encryption Alone is Inadequate:** Transmitting ciphertext over public channels or monitored networks reveals that confidential communication is occurring. It alerts eavesdroppers, automated firewalls, and deep packet inspection (DPI) systems.
* **Steganography Alone is Inadequate:** Pure steganography hides the presence of the data, but if an adversary applies statistical steganalysis (e.g., Chi-Square or RS analysis) and extracts the raw bits, the plaintext message is instantly compromised.
* **The SecureStego Defense-in-Depth Solution:** 
  1. Steganography conceals the transmission so the carrier appears as an innocuous digital image.
  2. Even if steganalysis discovers embedded bits, the adversary faces an impenetrable 256-bit AES-GCM cipher with a 128-bit authentication tag that cannot be decrypted without the user's secret passphrase.

---

## 🔒 Cryptographic & Steganographic Protocol

### Binary Payload Specification (v1)

Each embedded payload is framed in a deterministic binary envelope:

| Offset (Bytes) | Length (Bytes) | Field Name | Description |
| :--- | :--- | :--- | :--- |
| `0..3` | 4 | **Magic Signature** | ASCII `'S' 'T' 'E' 'G'` (`0x53, 0x54, 0x45, 0x47`) |
| `4` | 1 | **Protocol Version** | Version identifier byte (`0x01`) |
| `5..20` | 16 | **PBKDF2 Salt** | 128-bit cryptographically secure random salt |
| `21..32` | 12 | **AES-GCM IV** | 96-bit cryptographically secure random nonce |
| `33..36` | 4 | **Ciphertext Length** | 32-bit Big-Endian Unsigned Integer ($L$) |
| `37..(37+L-1)`| $L$ | **Ciphertext + Tag** | AES-256-GCM encrypted payload with trailing 16-byte GMAC tag |

**Total Header Size:** 37 bytes ($296$ bits).

### Spatial LSB Pixel Embedding

* An image of dimensions $W \times H$ yields $W \times H \times 4$ values: `[R, G, B, A, R, G, B, A, ...]`.
* **R, G, and B Channels:** 1 bit is embedded into the least significant bit (LSB) of each color channel:
  $$\text{Channel}_{\text{new}} = (\text{Channel}_{\text{old}} \ \& \ \text{0xFE}) \ | \ \text{Bit}$$
* **Alpha Channel:** Strictly preserved at `255` (fully opaque). This prevents browser canvas alpha premultiplication from corrupting the RGB color components.
* **Carrier Capacity:** Each pixel stores 3 bits of hidden data.
  $$\text{Capacity (Bytes)} = \left\lfloor \frac{W \times H \times 3}{8} \right\rfloor$$
  $$\text{Usable Payload (Bytes)} = \text{Capacity} - 37 \text{ bytes}$$

---

## ✨ Key Features

- **AES-256-GCM Authenticated Encryption:** Industry-standard symmetric cipher providing confidentiality and tamper-detection via a 128-bit authentication tag.
- **PBKDF2 Key Derivation:** 100,000 computation iterations with HMAC-SHA-256 and unique 16-byte salts to defeat GPU/ASIC dictionary attacks.
- **LSB Spatial Embedding:** Imperceptible $\pm 1$ bit shifts ($< 0.39\%$ color shift) completely indistinguishable to the human visual cortex.
- **100% Client-Side In-Browser Processing:** Web Crypto API (`window.crypto.subtle`) and HTML5 Canvas ensure zero bytes of image, text, or keys ever leave the client's device.
- **Lossless PNG Architecture:** Automatically exports carrier images in PNG format to preserve discrete bit values from destructive lossy compression (such as JPEG DCT quantization).
- **Procedural Sample Generator:** Includes 3 procedural cyber-themed test images ("Cyber Shield", "Matrix Grid", "Cosmic Nebula") for instant 1-click testing.
- **Real-Time Capacity & Entropy Meter:** Live visual progress bar calculating carrier capacity vs payload length, preventing carrier overflow.
- **Dark / Light Cyber Interface:** Modern dark cybersecurity theme with glassmorphism, neon highlights, and optional CRT scanline effects.

---

## 🖥️ Modules & Pages

1. **Home (`#home`):** Hero section with quick launch CTAs, interactive 5-stage cryptographic pipeline visualizer, key features grid, and live security specifications.
2. **About Project (`#about`):** Understandable explanations of AES symmetric ciphers, LSB mechanics, project objectives, and 5 core security advantages.
3. **How It Works (`#how-it-works`):** Professional step-by-step flowchart diagrams for both SENDER and RECEIVER pipelines, plus an interactive bit-level modification simulator with live color swatch comparison.
4. **Hide Message (`#hide`):** Core module for drag-and-drop carrier image uploads, secret message input, passphrase validation with strength indicator, AES encryption, LSB pixel embedding, and lossless PNG download.
5. **Extract Message (`#extract`):** Core module for uploading stego images, inspecting detected embedded metadata headers, entering passphrases, AES-256-GCM authentication, and 1-click copying of verified plaintexts.
6. **Security (`#security`):** Cryptographic whitepaper detailing Galois/Counter Mode, nonces, CSPRNGs, threat modeling, and a comparison of Lossless PNG vs Lossy JPEG.
7. **Contact (`#contact`):** Academic context, developer profile placeholders, and a responsive feedback form with client-side validation.

---

## 🛠️ Technology Stack

- **Frontend:** HTML5, CSS3, JavaScript (ES6+), React.js components
- **Styling:** Tailwind CSS, Glassmorphic CSS custom design system
- **Cryptography:** Native W3C Web Crypto API (`window.crypto.subtle`)
- **Key Derivation:** PBKDF2 (100,000 iterations, SHA-256, 128-bit random salt)
- **Encryption:** AES-256-GCM (96-bit random IV, 128-bit authentication tag)
- **Image Processing:** HTML5 Canvas API (2D Context, `ImageData`, `Uint8ClampedArray`)
- **Icons:** Scalable Vector Graphics (SVG) cybersecurity icon set

---

## 🚀 Installation & Running Guide

SecureStego is engineered to run seamlessly across all environments with zero required server dependencies.

### Option 1: Direct Local Browser Execution (No Installation Required)

Because SecureStego includes a universal standalone bundle (`js/bundle.js`), you can immediately double-click and open `index.html` in any modern web browser:

1. Navigate to the project directory:
   ```powershell
   cd a:\cryptography
   ```
2. Double-click `index.html` or open it in Google Chrome, Microsoft Edge, Mozilla Firefox, or Brave.

### Option 2: Run with Python Built-in HTTP Server

```bash
python -m http.server 8000
```
Then open your browser to [http://localhost:8000](http://localhost:8000).

### Option 3: Run as a Modern React + Vite Application

If Node.js and npm are installed on your workstation:

```bash
# Install dependencies
npm install

# Start Vite development server
npm run dev

# Run automated cryptographic test suite
npm test
```

---

## 🔒 Threat Model & Security Limitations

| Attack Vector | Vulnerability Assessment | SecureStego Mitigation |
| :--- | :--- | :--- |
| **Visual Inspection** | Stego image compared to original | Imperceptible: alters channel values by at most $\pm 1$ ($0.39\%$ shift). |
| **Raw LSB Extraction** | Adversary extracts bitstream with script | Ciphertext is encrypted with AES-256-GCM; computationally infeasible to decrypt. |
| **Ciphertext Tampering** | Adversary modifies pixel bits in transit | AES-GCM 128-bit authentication tag fails verification; prevents altered plaintexts. |
| **Rainbow Table / Precompute** | Precomputed password dictionaries | 16-byte random salt per encryption renders precomputed tables ineffective. |
| **Brute-Force Passwords** | High-speed dictionary guessing | 100,000 PBKDF2 SHA-256 iterations impose high computational cost per guess. |
| **Network Interception** | Data sniffed during transmission | 100% Client-side processing; zero network requests occur during encryption or extraction. |

### Operational Warnings & Best Practices:
1. **Never Save as JPEG:** JPEG's Discrete Cosine Transform (DCT) lossy compression destroys least significant bit data. Always save and share stego images as lossless PNG files.
2. **Send as File / Document:** Messaging platforms (e.g., WhatsApp, Discord) recompress uploaded pictures by default. Always select "Send as File / Document" to avoid compression.
3. **Passphrase Entropy:** Always use a passphrase of 12+ characters with mixed case, numbers, and symbols.

---

## 📐 Mathematical Model

Let an image $I$ be an array of color channel integers $C \in \{0, \dots, 255\}$.
For a binary payload stream $B = [b_0, b_1, \dots, b_{N-1}]$ where $b_k \in \{0, 1\}$:

The embedding function $E(c, b)$ is defined as:
$$E(c, b) = (c \land \text{0xFE}) \lor b$$

The extraction function $D(c')$ is defined as:
$$D(c') = c' \land 1$$

Since $|E(c, b) - c| \le 1$, the maximum distortion per color channel is:
$$\Delta_{\max} = \frac{1}{255} \approx 0.392\%$$
Which is strictly below the human Contrast Sensitivity Function (CSF) threshold in high-frequency spatial areas.

---

## 📜 Academic & Research Context

Built for cybersecurity students, cryptographic engineers, and digital privacy researchers exploring defense-in-depth security architectures.

* **License:** MIT License
* **Standard Conformance:** NIST FIPS 197 (AES), NIST SP 800-38D (GCM), RFC 8018 (PBKDF2), W3C Web Cryptography API Recommendation.
