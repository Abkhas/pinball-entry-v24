import { Canvas } from 'canvas';
import { Table, Target, Ramp } from './table';
import { Vector2 } from './math';
import { ClockworkSubsystem } from './subsystems';

const CYAN = '#4169E1';
const GOLD = '#FFD700';
const BRASS = '#B87333';
const SILVER = '#C0C0C0';
const RUBY = '#DC143C';
const EMERALD = '#50C878';
const IVORY = '#FFFFF0';
const MAGENTA = '#FF00FF';
const ELECTRIC_BLUE = '#00BFFF';
const ROSE = '#FF007F';
const CHARTREUSE = '#7FFF00';
const MIDNIGHT_BLUE = '#191970';
const SLATE_GRAY = '#708090';
const DARK_BRASS = '#8B4513';
const DARK_GOLD = '#DAA520';
const BURNT_SIENNA = '#8B4513';
const COBALT = '#0047AB';
const SCARLET = '#DC143C';
const MUSTARD = '#FFDB58';

export class ClockworkRenderer {
  canvas: Canvas;
  ctx: CanvasRenderingContext2D;
  font: string;

  constructor(width: number, height: number) {
    this.canvas = new Canvas(width, height);
    this.ctx = this.canvas.getContext('2d')!;
    this.font = 'bold 14px "Courier New", monospace';
    this.ctx.font = this.font;
  }

  renderTable(table: Table, camera: { x: number, y: number, zoom: number }) {
    const ctx = this.ctx;
    const zoom = camera.zoom;
    const x = camera.x;
    const y = camera.y;

    ctx.save();
    ctx.translate(x, y);

    const bgGradient = ctx.createLinearGradient(0, 0, 720, 900);
    bgGradient.addColorStop(0, '#2c2c2c');
    bgGradient.addColorStop(0.5, '#1a1a1a');
    bgGradient.addColorStop(1, '#0f0f0f');
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, 720, 900);

    ctx.fillStyle = '#1e1e1e';
    ctx.fillRect(-20, -20, 760, 940);

    this.renderGears(ctx, zoom);
    this.renderRamps(ctx, table.ramps, zoom);
    this.renderFill(ctx, zoom);
  }

  renderGears(ctx: CanvasRenderingContext2D, zoom: number) {
    const gears = [
      { x: 80, y: 100, radius: 40, teeth: 12, color: BRASS, speed: 1 },
      { x: 180, y: 100, radius: 60, teeth: 18, color: GOLD, speed: -1.5 },
      { x: 280, y: 100, radius: 35, teeth: 10, color: BRASS, speed: 2 },
      { x: 50, y: 200, radius: 50, teeth: 16, color: SILVER, speed: -1 },
      { x: 150, y: 200, radius: 45, teeth: 14, color: GOLD, speed: 1.2 },
      { x: 250, y: 200, radius: 45, teeth: 14, color: SILVER, speed: 0.8 },
      { x: 350, y: 200, radius: 55, teeth: 20, color: BRASS, speed: -1.3 },
    ];

    gears.forEach((gear, i) => {
      ctx.save();
      ctx.translate(gear.x * zoom, gear.y * zoom);
      ctx.rotate(Date.now() * 0.001 * gear.speed);

      ctx.fillStyle = gear.color;
      ctx.beginPath();
      for (let j = 0; j < gear.teeth * 2; j++) {
        const angle = (Math.PI * j) / gear.teeth;
        const r = j % 2 === 0 ? gear.radius * zoom : gear.radius * 0.85 * zoom;
        ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
      }
      ctx.closePath();
      ctx.fill();

      ctx.fillStyle = DARK_BRASS;
      ctx.beginPath();
      ctx.arc(0, 0, gear.radius * 0.3 * zoom, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = DARK_GOLD;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(0, 0, gear.radius * 0.7 * zoom, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();
    });
  }

  renderRamps(ctx: CanvasRenderingContext2D, ramps: Ramp[], zoom: number) {
    ramps.forEach((ramp) => {
      const grad = ctx.createLinearGradient(ramp.start.x * zoom, ramp.start.y * zoom, ramp.end.x * zoom, ramp.end.y * zoom);
      grad.addColorStop(0, 'rgba(180, 180, 180, 0.3)');
      grad.addColorStop(1, 'rgba(255, 255, 255, 0.5)');

      ctx.fillStyle = grad;
      ctx.strokeStyle = COBALT;
      ctx.lineWidth = 4;

      ctx.beginPath();
      ctx.moveTo(ramp.start.x * zoom, ramp.start.y * zoom);
      ctx.lineTo(ramp.end.x * zoom, ramp.end.y * zoom);

      ramp.checkpoints.forEach(cp => {
        ctx.lineTo(cp.x * zoom, cp.y * zoom);
      });

      ctx.lineTo(ramp.start.x * zoom, ramp.start.y * zoom);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
      ctx.font = 'bold 12px sans-serif';
      ctx.fillText(ramp.score >= 20000 ? `JACKPOT+${ramp.score}` : '20000', 
        (ramp.end.x - 60) * zoom, 
        ramp.end.y * zoom - 10);
    });
  }

  renderFill(ctx: CanvasRenderingContext2D, zoom: number) {
    ctx.fillStyle = '#1a1a1a';
    ctx.fillRect(320 * zoom, 0, 80 * zoom, 900 * zoom);
  }

  renderTargets(table: Table, subsystem: ClockworkSubsystem, camera: { x: number, y: number, zoom: number }, showArithmetic: boolean = true) {
    const ctx = this.ctx;
    const zoom = camera.zoom;
    const x = camera.x;
    const y = camera.y;

    table.targets.forEach((target) => {
      ctx.save();
      ctx.translate(target.x * zoom, target.y * zoom);

      ctx.fillStyle = target.color;
      ctx.shadowColor = target.color;
      ctx.shadowBlur = 15;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 3;

      if (target.type === 'bumper') {
        const radius = (Math.max(target.width, target.height) / 2 + 5) * zoom;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = 'white';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(target.label, 0, 0);
      }

      ctx.restore();

      if (showArithmetic && subsystem.payoutHistory.length > 0) {
        ctx.save();
        ctx.scale(zoom, zoom);
        ctx.fillStyle = '#ffffff';
        ctx.font = this.font;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'bottom';
        const lastPayout = JSON.parse(subsystem.payoutHistory[subsystem.payoutHistory.length - 1]);
        ctx.fillText(`${lastPayout.target}: ${lastPayout.total}`, target.x + (target.width / 2 + 10), target.y - 5);
        ctx.fillText(lastPayout.arithmetic, target.x + (target.width / 2 + 10), target.y - 17);
        ctx.restore();
      }
    });
  }

  renderUI(info: {
    score: number;
    balls: number;
    mainspring: number;
    currentWind: number;
    windTarget: number;
    multiballBalls: number;
    jackpot: number;
    mode: 'aim' | 'proof' | 'grand',
  }, camera: { x: number, y: number, zoom: number }) {
    const ctx = this.ctx;
    const zoom = camera.zoom;
    const x = camera.x;
    const y = camera.y;

    ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.fillRect(10 * zoom, 10 * zoom, 250 * zoom, 200 * zoom);

    ctx.fillStyle = GOLD;
    ctx.font = `bold ${20 * zoom}px "Courier New", monospace`;
    ctx.textAlign = 'center';
    ctx.shadowColor = GOLD;
    ctx.shadowBlur = 10;
    ctx.fillText('CLOCKWORK', 360 * zoom, 35 * zoom);
    ctx.shadowBlur = 0;

    ctx.fillStyle = WHITE(0.85);
    ctx.font = `${14 * zoom}px "Courier New", monospace`;
    ctx.textAlign = 'left';

    const fontSize = 14;
    let py = 60 * zoom;
    const lineHeight = 16 * zoom;

    ctx.fillText(`SCORE: ${info.score.toLocaleString()}`, 20 * zoom, py);
    py += lineHeight;

    ctx.fillText(`BALLS: ${info.balls} (Self) + ${info.multiballBalls} (Temp)`, 20 * zoom, py);
    py += lineHeight;

    ctx.fillText(`MAINTWIND: ${info.currentWind.toLocaleString()} / ${info.windTarget.toLocaleString()}`, 20 * zoom, py);
    py += lineHeight;

    ctx.fillText(`SPRING: ${info.mainspring.toLocaleString()}`, 20 * zoom, py);
    py += lineHeight;

    ctx.fillText(`JACKPOT: ${info.jackpot.toLocaleString()}`, 20 * zoom, py);
    py += lineHeight;

    ctx.fillStyle = info.mode === 'aim' ? GOLD : (info.mode === 'proof' ? BRASS : ELECTRIC_BLUE);
    ctx.fillText(`MODE: ${info.mode.toUpperCase()}`, 20 * zoom, py);

    if (info.mode === 'proof' && info.score > 0) {
      ctx.fillStyle = 'white';
      ctx.textAlign = 'center';
      ctx.fillText('PROOF - Payoff Arithmetic Shown', 360 * zoom, 85 * zoom);
      py = 110 * zoom;

      if (info.payouts && info.payouts.length > 0) {
        info.payouts.forEach((payout: any, i: number) => {
          if (py < 180 * zoom) {
            ctx.textAlign = 'left';
            ctx.fillText(`${i + 1}. ${payout.target}: ${payout.total}`, 20 * zoom, py);
            ctx.fillText(`   ${payout.arithmetic}`, 20 * zoom, py + 15 * zoom);
            py += 35 * zoom;
          }
        });
      }
    }
  }

  renderTrajectory(ball: { x: number, y: number }, target: Vector2, camera: { x: number, y: number, zoom: number }, strength: number) {
    const ctx = this.ctx;
    const zoom = camera.zoom;
    const x = camera.x;
    const y = camera.y;

    ctx.strokeStyle = 'rgba(255, 255, 0, 0.3)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 10]);

    ctx.beginPath();
    ctx.moveTo(ball.x * zoom, ball.y * zoom);

    let vx = (target.x - ball.x) * strength;
    let vy = (target.y - ball.y) * strength;
    let px = ball.x;
    let py = ball.y;

    for (let i = 0; i < 50; i++) {
      py += 800 * zoom;
      vx *= 0.988;
      vy *= 0.988;
      px += vx;
      py += vy;

      if (py > 900 * zoom) break;
      ctx.lineTo(px * zoom, py * zoom);
    }

    ctx.stroke();
    ctx.setLineDash([]);
  }

  save(filename: string) {
    this.canvas.save(filename);
  }

  async toBuffer(): Promise<Buffer> {
    return this.canvas.toBuffer('image/png');
  }

  toDataURL(): string {
    return this.canvas.toDataURL();
  }
}

function WHITE(alpha: number): string {
  return `rgba(255, 255, 255, ${alpha})`;
}
