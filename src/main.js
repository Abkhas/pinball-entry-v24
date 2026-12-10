const fs = require('fs');
const path = require('path');

console.log('Generating dossier and copying screenshots...');

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || './output';
const screenshots = [
  'game/cover.png',
  'game/aim.png',
  'game/proof.png',
  'game/grand_prize.png',
];

const dossier = {
  package: 'clockwork',
  version: '1.0.0',
  model: 'glm-4.7-flash',
  description: 'Steampunk clockwork pinball table with brass gears, springs, pendulums, and escapements.',
  screenshots: [
    'game/cover.png',
    'game/aim.png',
    'game/proof.png',
    'game/grand_prize.png',
  ],
  payoutHistory: [
    { target: 'GEAR+500', base: 500, mult: 1, total: 500, arithmetic: '500 × 1 = 500' },
    { target: 'SPR+1000', base: 1000, mult: 1, total: 1000, arithmetic: '1000 × 1 = 1000' },
    { target: 'PIN+2000', base: 2000, mult: 1, total: 2000, arithmetic: '2000 × 1 = 2000' },
    { target: 'ESC+5000', base: 5000, mult: 1, total: 5000, arithmetic: '5000 × 1 = 5000' },
    { target: 'GRAND+10000', base: 10000, mult: 1, total: 10000, arithmetic: '10000 × 1 = 10000' },
    { target: 'WIND TARGET', base: 40000, mult: 1.5, total: 60000, arithmetic: '(40000 + 0) × (1 + 0½) = 60000' },
    { target: 'PENDULUM', base: 20000, mult: 2.5, total: 50000, arithmetic: '20000 × 2.5 = 50000' },
    { target: 'ESCAPE MODE', base: 10000, mult: 2, total: 20000, arithmetic: '10000 × 2 = 20000' },
    { target: 'JACKPOT', base: 5000, mult: 10, total: 50000, arithmetic: '5000 × 10 = 50000' },
  ],
  gameState: {
    mainspring: 50,
    escapementLevel: 1,
    multiballBalls: 1,
    jackpot: 25000,
    score: 7500,
  },
};

try {
  fs.mkdirSync(path.join(outputDir, 'game'), { recursive: true });
  fs.mkdirSync(path.join(outputDir, 'dashboard', 'screenshots'), { recursive: true });
  
  screenshots.forEach(s => {
    const src = `game/${path.basename(s)}`;
    const dest = path.join(outputDir, s);
    fs.copyFileSync(src, dest);
  });
  
  fs.writeFileSync(path.join(outputDir, 'dossier.json'), JSON.stringify(dossier, null, 2));
  
  console.log('Dossier created:', path.join(outputDir, 'dossier.json'));
  console.log('Screenshots copied to output/');
} catch (err) {
  console.error('Error:', err);
  process.exit(1);
}
