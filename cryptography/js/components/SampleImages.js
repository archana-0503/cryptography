/**
 * SecureStego - Procedural Sample Carrier Image Generator
 * Generates beautiful, cybersecurity-themed sample carrier images directly on HTML5 Canvas.
 * Allows 1-click testing without needing external image downloads.
 */

export const SampleImages = {
  PRESETS: [
    {
      id: 'cyber-shield',
      title: 'Cyber Shield',
      desc: 'Glowing cyan & emerald security shield with cyber grid (500x500)',
      width: 500,
      height: 500,
      draw: (ctx, w, h) => {
        // Background gradient
        const bg = ctx.createLinearGradient(0, 0, w, h);
        bg.addColorStop(0, '#040d21');
        bg.addColorStop(0.5, '#061738');
        bg.addColorStop(1, '#020712');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Cyber grid lines
        ctx.strokeStyle = 'rgba(0, 240, 255, 0.12)';
        ctx.lineWidth = 1;
        const step = 25;
        for (let x = 0; x < w; x += step) {
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let y = 0; y < h; y += step) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Concentric radar circles
        const cx = w / 2;
        const cy = h / 2;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
        for (let r = 50; r <= 200; r += 50) {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Glowing shield
        ctx.save();
        ctx.translate(cx, cy - 10);
        ctx.beginPath();
        ctx.moveTo(0, -90);
        ctx.bezierCurveTo(70, -85, 80, -40, 80, 20);
        ctx.bezierCurveTo(80, 80, 30, 115, 0, 130);
        ctx.bezierCurveTo(-30, 115, -80, 80, -80, 20);
        ctx.bezierCurveTo(-80, -40, -70, -85, 0, -90);
        ctx.closePath();

        // Shield fill
        const shieldGrad = ctx.createLinearGradient(0, -90, 0, 130);
        shieldGrad.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
        shieldGrad.addColorStop(1, 'rgba(16, 185, 129, 0.15)');
        ctx.fillStyle = shieldGrad;
        ctx.fill();

        ctx.strokeStyle = '#00f0ff';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 18;
        ctx.stroke();

        // Inner lock symbol inside shield
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#10b981';
        ctx.fillRect(-22, 10, 44, 34);
        ctx.strokeStyle = '#34d399';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 10, 15, Math.PI, 0, false);
        ctx.stroke();

        // Keyhole
        ctx.fillStyle = '#040d21';
        ctx.beginPath();
        ctx.arc(0, 23, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(-2, 23, 4, 10);

        ctx.restore();

        // Corner cyber markers
        const drawMarker = (x, y, dx, dy) => {
          ctx.strokeStyle = '#10b981';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(x + dx * 20, y);
          ctx.lineTo(x, y);
          ctx.lineTo(x, y + dy * 20);
          ctx.stroke();
        };
        drawMarker(20, 20, 1, 1);
        drawMarker(w - 20, 20, -1, 1);
        drawMarker(20, h - 20, 1, -1);
        drawMarker(w - 20, h - 20, -1, -1);

        // Tech caption
        ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
        ctx.font = '12px "Courier New", monospace';
        ctx.fillText('SECURE_STEGO // CARRIER_V1', 30, h - 35);
        ctx.fillText('STATUS: OPTIMAL_ENTROPY', 30, h - 20);
      }
    },
    {
      id: 'matrix-grid',
      title: 'Matrix Stream',
      desc: 'Neon emerald binary waterfall & cyber circuit matrix (600x450)',
      width: 600,
      height: 450,
      draw: (ctx, w, h) => {
        // Dark background
        ctx.fillStyle = '#030805';
        ctx.fillRect(0, 0, w, h);

        // Matrix streams
        const chars = '01ABCDEF0123456789§$%&#<>{}[]';
        ctx.font = '14px monospace';

        const cols = Math.floor(w / 18);
        for (let col = 0; col < cols; col++) {
          const x = col * 18 + 6;
          const streamLen = 12 + Math.floor(Math.sin(col * 3) * 6 + 6);
          const startY = (col * 37) % h;

          for (let row = 0; row < streamLen; row++) {
            const y = (startY + row * 16) % h;
            const char = chars[(col * 7 + row * 13) % chars.length];
            const alpha = Math.max(0.08, 1 - (row / streamLen));

            if (row === 0) {
              ctx.fillStyle = '#ffffff';
              ctx.shadowColor = '#00ff66';
              ctx.shadowBlur = 8;
            } else {
              ctx.fillStyle = `rgba(0, 255, 102, ${alpha.toFixed(2)})`;
              ctx.shadowBlur = 0;
            }
            ctx.fillText(char, x, y);
          }
        }

        // Circuit overlays
        ctx.shadowBlur = 0;
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.4)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(40, 200);
        ctx.lineTo(160, 200);
        ctx.lineTo(200, 240);
        ctx.lineTo(400, 240);
        ctx.lineTo(440, 200);
        ctx.lineTo(w - 40, 200);
        ctx.stroke();

        // Node dots
        const nodes = [40, 160, 200, 400, 440, w - 40];
        nodes.forEach(nx => {
          ctx.fillStyle = '#00ff66';
          ctx.beginPath();
          ctx.arc(nx, nx === 200 || nx === 400 ? 240 : 200, 4, 0, Math.PI * 2);
          ctx.fill();
        });
      }
    },
    {
      id: 'nebula-horizon',
      title: 'Cosmic Nebula',
      desc: 'Deep purple cosmic nebula with starlight gradient (540x540)',
      width: 540,
      height: 540,
      draw: (ctx, w, h) => {
        // Deep space gradient
        const bg = ctx.createRadialGradient(w / 2, h / 2, 50, w / 2, h / 2, w / 1.4);
        bg.addColorStop(0, '#2e0854');
        bg.addColorStop(0.4, '#150630');
        bg.addColorStop(0.8, '#080214');
        bg.addColorStop(1, '#020005');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, w, h);

        // Nebula cloud glows
        const drawNebula = (cx, cy, r, color1, color2) => {
          const rad = ctx.createRadialGradient(cx, cy, 10, cx, cy, r);
          rad.addColorStop(0, color1);
          rad.addColorStop(1, color2);
          ctx.fillStyle = rad;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.fill();
        };

        drawNebula(w * 0.4, h * 0.45, 180, 'rgba(168, 85, 247, 0.45)', 'rgba(0,0,0,0)');
        drawNebula(w * 0.65, h * 0.55, 160, 'rgba(56, 189, 248, 0.35)', 'rgba(0,0,0,0)');
        drawNebula(w * 0.5, h * 0.35, 140, 'rgba(236, 72, 153, 0.25)', 'rgba(0,0,0,0)');

        // Stars
        for (let i = 0; i < 120; i++) {
          const sx = (i * 137.5) % w;
          const sy = (i * 219.3) % h;
          const sr = ((i * 17) % 3) * 0.7 + 0.8;
          const brightness = ((i * 31) % 10) / 10 * 0.6 + 0.4;
          ctx.fillStyle = `rgba(255, 255, 255, ${brightness.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Geometric cyber reticle
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.6)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 80, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = 'rgba(56, 189, 248, 0.7)';
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, 110, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
    }
  ],

  /**
   * Render a preset onto a fresh HTML Canvas and return its data
   * @param {string} presetId - 'cyber-shield' | 'matrix-grid' | 'nebula-horizon'
   * @returns {{canvas: HTMLCanvasElement, imageData: ImageData, dataUrl: string, width: number, height: number, name: string}}
   */
  generate(presetId = 'cyber-shield') {
    const preset = this.PRESETS.find(p => p.id === presetId) || this.PRESETS[0];
    const canvas = document.createElement('canvas');
    canvas.width = preset.width;
    canvas.height = preset.height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    // Draw preset graphics
    preset.draw(ctx, preset.width, preset.height);

    // Get ImageData
    const imageData = ctx.getImageData(0, 0, preset.width, preset.height);
    const dataUrl = canvas.toDataURL('image/png');

    return {
      canvas,
      ctx,
      imageData,
      dataUrl,
      width: preset.width,
      height: preset.height,
      name: `${preset.id}.png`,
      title: preset.title
    };
  }
};
