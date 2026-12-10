import { Vector2 } from './math';
import { Ball } from './physics';

export class TrajectoryPredictor {
  gravity: number;
  airResistance: number;

  constructor(gravity: number = 500, airResistance: number = 0.01) {
    this.gravity = gravity;
    this.airResistance = airResistance;
  }

  predict(startPos: Vector2, direction: Vector2, power: number, timeStep: number = 0.016): Vector2[] {
    const points: Vector2[] = [];
    const velocity = direction.normalize();

    let pos = { ...startPos };
    let vel = {
      x: velocity.x * power * 80,
      y: velocity.y * power * 80,
    };

    for (let t = 0; t < 50; t++) {
      vel.y += this.gravity * timeStep;
      vel.x *= 1 - this.airResistance * timeStep;
      vel.y *= 1 - this.airResistance * timeStep;

      pos.x += vel.x * timeStep;
      pos.y += vel.y * timeStep;

      if (pos.y > 1000 || pos.x < 0 || pos.x > 720) break;
      points.push(new Vector2(pos.x, pos.y));
    }

    return points;
  }

  getBestDirection(x: number, y: number, targetX: number, targetY: number): Vector2 {
    const dx = targetX - x;
    const dy = targetY - y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    return new Vector2(dx / dist, dy / dist);
  }
}
