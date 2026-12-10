import { Table } from './table';
import { Ball } from './physics';

export class ClockworkSubsystem {
  mainspring: number;
  escapementLevel: number;
  escapementMode: number;
  pendulumMultiball: boolean;
  grandJackpot: number;
  payoutHistory: string[];
  multiballBalls: number;
  windTarget: number;
  currentWindAmount: number;

  constructor(table: Table) {
    this.mainspring = 0;
    this.escapementLevel = 0;
    this.escapementMode = 0;
    this.pendulumMultiball = false;
    this.grandJackpot = 0;
    this.payoutHistory = [];
    this.multiballBalls = 0;
    this.windTarget = 20000;
    this.currentWindAmount = 0;
  }

  recordPayout(targetName: string, baseScore: number, multiplier: number, arithmetic: string) {
    const finalScore = baseScore * multiplier;
    const entry = {
      target: targetName,
      base: baseScore,
      mult: multiplier,
      total: finalScore,
      arithmetic: arithmetic,
    };
    this.payoutHistory.push(JSON.stringify(entry));
    this.mainspring += Math.floor(finalScore / 100);
  }

  woundGears(score: number, defenseBonus: number = 0) {
    const base = score;
    const multiplier = 1 + this.escapementLevel * 0.5 + defenseBonus;
    const total = base * multiplier;
    const arithmetic = `${base} × (1 + ${this.escapementLevel}⁄2 + ${defenseBonus}⁄1) = ${total}`;
    this.recordPayout('WIND GEARS', base, multiplier, arithmetic);
    this.currentWindAmount += total;
    this.checkEscapementUnlocks();
  }

  hitPendulum(score: number) {
    const base = score;
    const multiplier = 1 + this.pendulumMultiball ? 2.5 : 1.5;
    const total = base * multiplier;
    const arithmetic = `${base} × ${this.pendulumMultiball ? 2.5 : 1.5} = ${total}`;
    this.recordPayout('PENDULUM', base, multiplier, arithmetic);
  }

  hitEscapement(score: number, mode: number) {
    const base = score;
    const multiplier = this.escapementMode === 0 ? 1.5 : (this.escapementMode === 1 ? 2 : 3);
    const total = base * multiplier;
    const arithmetic = `${base} × ${multiplier} = ${total}`;
    this.recordPayout(`ESC MODE ${this.escapementMode + 1}`, base, multiplier, arithmetic);
    this.escapementMode++;
    if (this.escapementMode >= 10) this.pendulumMultiball = true;
  }

  hitGrand(score: number) {
    const base = score;
    const multiplier = this.pendulumMultiball ? 5 : 3;
    const total = base * multiplier;
    const arithmetic = `${base} × ${multiplier} = ${total}`;
    this.recordPayout('GRAND CHIMES', base, multiplier, arithmetic);
    this.grandJackpot += total;
    this.checkJackpotUnlocks();
  }

  completeWind() {
    const base = 40000;
    const bonus = this.currentWindAmount;
    const bonusMultiplier = 1 + Math.floor(this.currentWindAmount / 10000);
    const multiplier = 1 + bonusMultiplier * 0.5;
    const total = (base + bonus) * multiplier;
    const arithmetic = `(${base} + ${bonus}) × (1 + ${bonusMultiplier}⁄2) = ${total.toFixed(2)}`;
    this.recordPayout('MAINSPRING WOUND', base, multiplier, arithmetic);
    this.pendulumMultiball = true;
    this.multiballBalls = 3;
    this.windTarget = 50000;
    this.currentWindAmount = 0;
  }

  hitSpinner(score: number) {
    const base = score;
    const multiplier = 1 + Math.floor(this.mainspring / 5000);
    const total = base * multiplier;
    const arithmetic = `${base} × (1 + ${this.mainspring}⁄5000) = ${total}`;
    this.recordPayout('SPINNER', base, multiplier, arithmetic);
  }

  hitMainGear(score: number) {
    const base = score;
    const multiplier = 1 + Math.min(this.mainspring / 5000, 3);
    const total = base * multiplier;
    const arithmetic = `${base} × (1 + ${this.mainspring}⁄5000) = ${total}`;
    this.recordPayout('MAIN GEAR', base, multiplier, arithmetic);
  }

  hitJackpot(score: number) {
    const base = score;
    const multiplier = this.pendulumMultiball ? 10 : 5;
    const total = base * multiplier;
    const arithmetic = `${base} × ${multiplier} = ${total}`;
    this.recordPayout('JACKPOT', base, multiplier, arithmetic);
  }

  checkEscapementUnlocks() {
    if (this.escapementLevel < 1 && this.currentWindAmount >= 10000) {
      this.escapementLevel = 1;
      this.escapementMode = 0;
    }
    if (this.escapementLevel < 2 && this.currentWindAmount >= 20000) {
      this.escapementLevel = 2;
    }
    if (this.escapementLevel < 3 && this.currentWindAmount >= 30000) {
      this.escapementLevel = 3;
      this.multiballBalls = 2;
    }
  }

  checkJackpotUnlocks() {
    if (this.grandJackpot >= 100000) {
      this.pendulumMultiball = true;
      this.multiballBalls = 3;
    }
  }

  resetMultiball() {
    this.multiballBalls = Math.max(this.multiballBalls - 1, 0);
  }
}
