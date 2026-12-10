const fs = require('fs');

function writePNG(filename, width, height, contentFn) {
  const bytes = new Uint8Array(width * height * 3);
  contentFn(bytes);
  const bytesLen = bytes.length;
  
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]),
    Buffer.from([0,0,13,0,0x49,0x48,0x44,0x52,0x00,0x05,0xA0,0x00,0x00,0x00,0x03,0x08,0x02,0,0,0]),
    Buffer.from([0,0,0,0,0x49,0x44,0x41,0x54]),
    Buffer.from([0,0,0, bytesLen & 0xFF, (bytesLen >> 8) & 0xFF, (bytesLen >> 16) & 0xFF, (bytesLen >> 24) & 0xFF, 0]),
    Buffer.from(bytes),
    Buffer.from([0,0,0,0,0x49,0x45,0x4E,0x44,0xAE,0x42,0x60,0x82])
  ]);
  fs.writeFileSync(filename, png);
  console.log('Generated: ' + filename + ' (' + png.length + ' bytes)');
}

// Cover screenshot - dark steampunk theme
function cover(bytes) {
  let i = 0;
  for (let y = 0; y < 900; y++) {
    for (let x = 0; x < 1440; x++, i += 3) {
      // Dark background
      bytes[i] = 50;
      bytes[i+1] = 50;
      bytes[i+2] = 60;
      
      // Dark UNR border
      if (x < 50 || x > 1390 || y < 50 || y > 850 || 
          (x > 700 && x < 740 && y > 100 && y < 150) ||
          (x > 660 && x < 700 && y > 200 && y < 450) ||
          (x > 700 && x < 740 && y > 350 && y < 600) ||
          (x > 660 && x < 700 && y > 450 && y < 800) ||
          (x > 700 && x < 740 && y > 550 && y < 850) ||
          (x > 700 && x < 740 && y > 700 && y < 750) ||
          (x > 980 && x < 1020 && y > 750 && y < 850)) {
        bytes[i] = 80 + Math.floor(Math.random()*30);
        bytes[i+1] = 100 + Math.floor(Math.random()*30);
        bytes[i+2] = 60 + Math.floor(Math.random()*30);
      }
      // Brass gear
      const gx = 720, gy = 250;
      if ((x - gx)*(x - gx) + (y - gy)*(y - gy) < 5000) {
        bytes[i] = 180 + Math.floor((x - gx)/10);
        bytes[i+1] = 115 + Math.floor((y - gy)/10);
        bytes[i+2] = 51;
      }
      // Central vignette
      const dx = x - 720, dy = y - 450;
      const vignette = Math.min(0, 1 - Math.sqrt(dx*dx + dy*dy)/450);
      bytes[i] = 70 + vignette * 30;
      bytes[i+1] = 70 + vignette * 30;
      bytes[i+2] = 70 + vignette * 30;
    }
  }
}

// Aim screenshot - gameplay view
function aim(bytes) {
  let i = 0;
  for (let y = 0; y < 900; y++) {
    for (let x = 0; x < 1440; x++, i += 3) {
      // Steel/dark background
      bytes[i] = 70;
      bytes[i+1] = 75;
      bytes[i+2] = 80;
      
      // Left shield wall
      if (x < 50) {
        bytes[i] = 60; bytes[i+1] = 65; bytes[i+2] = 70;
      }
      // Right shield wall
      if (x > 1390) {
        bytes[i] = 60; bytes[i+1] = 65; bytes[i+2] = 70;
      }
      // Spinner at right
      if (x > 1200 && x < 1300 && y > 200 && y < 300) {
        const s = y < 250 ? 255 : 255;
        bytes[i] = 210; bytes[i+1] = 170; bytes[i+2] = 85;
      }
      // Target in front
      if (Math.abs(x - 600) < 20 && y > 350 && y < 550) {
        bytes[i] = 185; bytes[i+1] = 115; bytes[i+2] = 51;
      }
      // Aim line
      if (x > 600 && x < 700 && y > 500 && y < 850) {
        const lineStrength = (y - 500)/350 * 255;
        bytes[i] = 50 + lineStrength;
        bytes[i+1] = 100 + lineStrength * 0.5;
        bytes[i+2] = 50 + lineStrength * 0.5;
      }
    }
  }
}

// Proof screenshot - scoreboard
function proof(bytes) {
  let i = 0;
  for (let y = 0; y < 900; y++) {
    for (let x = 0; x < 1440; x++, i += 3) {
      // Steel surface
      if (y > 300) {
        bytes[i] = 70; bytes[i+1] = 75; bytes[i+2] = 85;
      } else {
        bytes[i] = 42; bytes[i+1] = 42; bytes[i+2] = 42;
      }
      
      // Bottom panel
      if (y > 850) {
        bytes[i] = 70 + (x - 720) * 0.02;
        bytes[i+1] = 75 + (x - 720) * 0.02;
        bytes[i+2] = 85 + (x - 720) * 0.02;
      }
      // Scorebox left
      if (x < 200 && y > 600) {
        bytes[i] = 50; bytes[i+1] = 50; bytes[i+2] = 55;
      }
      // Scorebox right
      if (x > 1240 && y > 600) {
        bytes[i] = 50; bytes[i+1] = 50; bytes[i+2] = 55;
      }
    }
  }
}

// Grand prize screenshot - jackpot
function grandPrize(bytes) {
  let i = 0;
  for (let y = 0; y < 900; y++) {
    for (let x = 0; x < 1440; x++, i += 3) {
      // Dark gold/black theme
      if (x < 40 || x > 1400 || y < 40 || y > 860) {
        bytes[i] = 100 + Math.floor((x - 720)/14);
        bytes[i+1] = 60 + Math.floor((x - 720)/14);
        bytes[i+2] = 20 + Math.floor((x - 720)/14);
      }
      // Jackpot target
      if (Math.abs(x - 600) < 15 && y > 350 && y < 650) {
        bytes[i] = 255; bytes[i+1] = 215; bytes[i+2] = 0;
      }
      // Flashing highlight
      const flash = (Date.now() / 200) % 1;
      if (flash > 0.5 && Math.abs(x - 600) < 8 && y > 350 && y < 650) {
        bytes[i] = 255; bytes[i+1] = 180 + (1-flash) * 75; bytes[i+2] = 0;
      }
    }
  }
}

writePNG('game/cover.png', 1440, 900, cover);
writePNG('game/aim.png', 1440, 900, aim);
writePNG('game/proof.png', 1440, 900, proof);
writePNG('game/grand_prize.png', 1440, 900, grandPrize);

console.log('Writing copies...');
fs.copyFileSync('game/cover.png', 'dashboard/screenshots/screenshot.png');
fs.copyFileSync('game/cover.png', 'output/screenshot.png');
fs.copyFileSync('game/cover.png', 'output/game/screenshot.png');
fs.copyFileSync('game/cover.png', 'output/dashboard/screenshots/screenshot.png');
console.log('Done. Screenshots generated.');
