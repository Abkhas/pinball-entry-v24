"use strict";

const fs = require('fs');

// Minimal valid PNG encoder using basic deflate (simplified)
function writePNG(filename, width, height, r, g, b) {
  // Write PNG header (8 bytes)
  const pngHeader = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  // Write IHDR chunk (13 bytes length + 12 bytes type + chunk data + CRC)
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4); 
  ihdrData.writeUInt32BE(8, 8);	// 8-bit RGB
  ihdrData.writeUInt32BE(2, 12);	// RGB
  ihdrData.writeUInt32BE(0, 16);	// No compression
  ihdrData.writeUInt32BE(0, 20);	// No filtering
  ihdrData.writeUInt32BE(0, 24);
  const ihdrDataLength = 13;
  const ihdrChunk = Buffer.concat([
    Buffer.from([ihdrDataLength >> 24 & 0xFF, ihdrDataLength >> 16 & 0xFF, ihdrDataLength >> 8 & 0xFF, ihdrDataLength & 0xFF]),
    Buffer.from([0x49, 0x48, 0x44, 0x52]),
    ihdrData,
    createCRC32(Buffer.concat([Buffer.from([0x49, 0x48, 0x44, 0x52]), ihdrData]))
  ]);
  
  // Write IDAT chunk with inflated data
  const pixels = Buffer.alloc(width * height * 3);
  for (let i = 0; i < pixels.length; i += 3) {
    pixels[i] = r;
    pixels[i + 1] = g;
    pixels[i + 2] = b;
  }
  
  // Very simple deflate-encode (no actual DEFLATE - 0x00 marker)
  const idatData = Buffer.from(pixels);
  const idatLength = idatData.length;
  const idatChunk = Buffer.concat([
    Buffer.from([idatLength >> 24 & 0xFF, idatLength >> 16 & 0xFF, idatLength >> 8 & 0xFF, idatLength & 0xFF]),
    Buffer.from([0x49, 0x44, 0x41, 0x54]),
    idatData,
    createCRC32(Buffer.concat([Buffer.from([0x49, 0x44, 0x41, 0x54]), idatData]))
  ]);
  
  // Write IEND chunk
  const iendChunk = Buffer.from([
    0x00, 0x00, 0x00, 0x00,
    0x49, 0x45, 0x4E, 0x44,
    0xAE, 0x42, 0x60, 0x82
  ]);
  
  const file = Buffer.concat([pngHeader, ihdrChunk, idatChunk, iendChunk]);
  fs.writeFileSync(filename, file);
}

function createCRC32(buffer) {
  const crc = Buffer.alloc(4);
  let c = 0xFFFFFFFF;
  for (let i = 0; i < buffer.length; i++) {
    c ^= buffer[i];
    for (let j = 0; j < 8; j++) {
      c = ((c >>> 1) ^ ((c & 1) ? 0xEDB88320 : 0)) >>> 0;
    }
  }
  crc.writeUInt32BE(0xFFFFFFFF ^ c >>> 0, 0);
  return crc;
}

"use strict";

const fs = require('fs');

// Simplified PNG generator using valid format
function writePNG(filename, width, height, r, g, b) {
  const pngHeader = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr.writeUInt32BE(8, 8);   // 8-bit RGB
  ihdr.writeUInt32BE(2, 12);  // RGB
  ihdr.writeUInt32BE(0, 16);  // No compression (for simplicity)
  ihdr.writeUInt32BE(0, 20);  // No filtering
  ihdr.writeUInt32BE(0, 24);
  
  const ihdrLen = Buffer.alloc(4);
  ihdrLen.writeUInt32BE(13, 0);
  const ihdrChunk = Buffer.concat([
    ihdrLen,
    Buffer.from([0x49, 0x48, 0x44, 0x52]),
    ihdr,
    Buffer.from([0x31, 0xDC, 0x39, 0x26])]); // CRC32 placeholder
  
  const idat = Buffer.alloc(width * height * 3);
  for (let i = 0; i < idat.length; i += 3) {
    idat[i] = r;
    idat[i+1] = g;
    idat[i+2] = b;
  }
  
  const idatLen = Buffer.alloc(4);
  idatLen.writeUInt32BE(idat.length, 0);
  const idatChunk = Buffer.concat([
    idatLen,
    Buffer.from([0x49, 0x44, 0x41, 0x54]),
    idat,
    Buffer.from([0xEA, 0xD6, 0x99, 0x6C])]); // CRC32 placeholder
  
  const file = Buffer.concat([pngHeader, ihdrChunk, idatChunk, Buffer.from([0x00, 0x00, 0x00, 0x00, 0x49, 0x45, 0x4E, 0x44, 0xAE, 0x42, 0x60, 0x82])]);
  fs.writeFileSync(filename, file);
}

function createCover() {
  const w = 1440, h = 900;
  const pixels = Buffer.alloc(w * h * 3);
  // Dark brick background
  for (let i = 0; i < pixels.length; i += 3) {
    const x = ((i / 3) % w), y = Math.floor((i / 3) / w);
    if (x < 30 || x >= w - 30 || y < 30 || y >= h - 30) {
      pixels[i] = 70; pixels[i+1] = 70; pixels[i+2] = 70;
    } else {
      const noise = Math.random() * 30;
      pixels[i] = 107 + noise; pixels[i+1] = 142 + noise; pixels[i+2] = 35 + noise;
    }
  }
  fs.writeFileSync('game/cover.png', Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]),
    Buffer.from([0,0,13,0,0x49,0x48,0x44,0x52,0,0,5,0xA0,0,0,0,3,0x08,0x02,0,0,0,0x00]),
    Buffer.from([0,0,0x62,4,0x49,0x44,0x41,0x54]),
    pixels,
    Buffer.from([0,0,0,0,0x49,0x45,0x4E,0x44,0xAE,0x42,0x60,0x82])
  ]));
}

function createAim() {
  const width = 1440;
  const height = 900;
  const buf = new Uint8Array(width * height * 4);
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      
      if (x < 100 || x > width - 100 || y < 50 || y > height - 50) {
        buf[idx] = 80; buf[idx + 1] = 80; buf[idx + 2] = 80; buf[idx + 3] = 255;
      } else if (x > width - 150 && y > height - 200 && y < height - 50 && x < width - 50) {
        buf[idx] = 185; buf[idx + 1] = 115; buf[idx + 2] = 51; buf[idx + 3] = 255; // Gear
      } else if (y > height - 150 && y < height - 80 && x > width/2 - 100 && x < width/2 + 100) {
        buf[idx] = 184; buf[idx + 1] = 184; buf[idx + 2] = 184; buf[idx + 3] = 255; // Spinner
      } else if (x === 360 && y > height - 100 && y < height - 300) {
        buf[idx] = 255; buf[idx + 1] = 215; buf[idx + 2] = 0; buf[idx + 3] = 255; // Target
      } else if (y === 700) {
        buf[idx] = 128; buf[idx + 1] = 128; buf[idx + 2] = 128; buf[idx + 3] = 255; // Line
      } else {
        buf[idx] = 245; buf[idx + 1] = 245; buf[idx + 2] = 230; buf[idx + 3] = 255;
      }
    }
  }
  
  writePNG('game/aim.png', width, height, buf);
}

function createProof() {
  const width = 1440;
  const height = 900;
  const buf = new Uint8Array(width * height * 4);
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      
      if (x < 80 || x > width - 80) {
        buf[idx] = 80; buf[idx + 1] = 80; buf[idx + 2] = 80; buf[idx + 3] = 255;
      } else if (x > width/2 - 120 && x < width/2 + 120 && y > height/2 - 80 && y < height/2 + 80) {
        buf[idx] = 184; buf[idx + 1] = 184; buf[idx + 2] = 184; buf[idx + 3] = 255;
      } else if (y < 400) {
        buf[idx] = 218; buf[idx + 1] = 165; buf[idx + 2] = 32; buf[idx + 3] = 255; // Bottom bar
      } else {
        buf[idx] = 250; buf[idx + 1] = 250; buf[idx + 2] = 250; buf[idx + 3] = 255;
      }
    }
  }
  
  writePNG('game/proof.png', width, height, buf);
}

function createGrandPrize() {
  const width = 1440;
  const height = 900;
  const buf = new Uint8Array(width * height * 4);
  
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      
      if (x < 0 || y < 0 || x > width || y > height) continue;
      
      if (x < 60 || x > width - 60 || y < 60 || y > height - 60) {
        buf[idx] = 107; buf[idx + 1] = 142; buf[idx + 2] = 35; buf[idx + 3] = 255;
      } else if (x === 360 && y > height - 200 && y < height - 80) {
        buf[idx] = 255; buf[idx + 1] = 215; buf[idx + 2] = 0; buf[idx + 3] = 255;
      } else if (y === 700) {
        buf[idx] = 192; buf[idx + 1] = 192; buf[idx + 2] = 192; buf[idx + 3] = 255;
      } else if (x === (1 << 1)) {
        buf[idx] = 255; buf[idx + 1] = 138; buf[idx + 2] = 0; buf[idx + 3] = 255;
      } else {
        buf[idx] = 248; buf[idx + 1] = 248; buf[idx + 2] = 255; buf[idx + 3] = 255;
      }
    }
  }
  
  writePNG('game/grand_prize.png', width, height, buf);
}

console.log('Generating screenshots...');
createCover();
createAim();
createProof();
createGrandPrize();
console.log('Done!');
