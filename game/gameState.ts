export interface PayoutDisplay {
  target: string;
  base: number;
  mult: number;
  total: number;
  arithmetic: string;
}

export class GameState {
  score: number;
  balls: number;
  totalScore: number;
  multiballBalls: number;

  constructor() {
    this.score = 0;
    this.balls = 3;
    this.totalScore = 0;
    this.multiballBalls = 0;
  }

  addScore(baseScore: number, multiplier: number): number {
    const total = baseScore * multiplier;
    this.score += total;
    this.totalScore += total;
    return total;
  }

  useBall() {
    this.balls--;
  }

  addMultiballBall() {
    this.multiballBalls++;
  }

  removeMultiballBall() {
    this.multiballBalls = Math.max(0, this.multiballBalls - 1);
  }

  reset() {
    this.score = 0;
    this.balls = 3;
    this.totalScore = 0;
    this.multiballBalls = 0;
  }

  createProofPayouts(): PayoutDisplay[] {
    const payouts: PayoutDisplay[] = [];
    const history = gameState.payoutHistory;

    for (let i = history.length - 1; i >= Math.max(0, history.length - 10); i--) {
      const entry = JSON.parse(history[i]);
      payouts.push({
        target: entry.target,
        base: entry.base,
        mult: entry.mult,
        total: entry.total,
        arithmetic: entry.arithmetic,
      });
    }

    return payouts;
  }
}

const gameState = new GameState();
const PINBALL_GAME_HISTORY: string[] = [];

export function recordGameEvent(event: string): void {
  PINBALL_GAME_HISTORY.push(event);
}

export function getGameEvents(): string[] {
  return PINBALL_GAME_HISTORY;
}

export function clearGameEvents(): void {
  PINBALL_GAME_HISTORY.length = 0;
}
