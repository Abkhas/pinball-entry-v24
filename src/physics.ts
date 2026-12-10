import { Vector2 } from '../game/math';

export interface PhysicsConfig {
  gravity: number;
  bounce: number;
  friction: number;
  airResistance: number;
}

export class Ball {
  position: Vector2;
  velocity: Vector2;
  radius: number;
  mass: number;

  constructor(x: number, y: number, radius: number = 12) {
    this.position = new Vector2(x, y);
    this.velocity = new Vector2(0, 0);
    this.radius = radius;
    this.mass = radius * 0.5;
  }

  update(dt: number, config: PhysicsConfig) {
    const effectiveGravity = config.gravity * dt;
    this.velocity.y += effectiveGravity;
    this.velocity.multiplyScalar(1 - config.airResistance * dt);
    this.velocity.multiplyScalar(1 - config.friction * dt);
    this.position.add(new Vector2(this.velocity.x * dt, this.velocity.y * dt));
  }

  applyImpulse(impulse: Vector2) {
    this.velocity.add(new Vector2(impulse.x / this.mass, impulse.y / this.mass));
  }

  stop() {
    this.velocity.set(0, 0);
  }
}

export interface Collision {
  normal: Vector2;
  depth: number;
  restitution: number;
}

export function rectCollision(ball: Ball, rect: { x: number, y: number, width: number, height: number }): Collision | null {
  const halfWidth = rect.width / 2;
  const halfHeight = rect.height / 2;

  const left = rect.x - halfWidth;
  const right = rect.x + halfWidth;
  const top = rect.y - halfHeight;
  const bottom = rect.y + halfHeight;

  if (ball.position.x + ball.radius < left || ball.position.x - ball.radius > right ||
      ball.position.y + ball.radius < top || ball.position.y - ball.radius > bottom) {
    return null;
  }

  const overlapLeft = right - (ball.position.x + ball.radius);
  const overlapRight = (ball.position.x - ball.radius) - left;
  const overlapTop = bottom - (ball.position.y + ball.radius);
  const overlapBottom = (ball.position.y - ball.radius) - top;

  const minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);

  if (minOverlap === overlapLeft) return { normal: new Vector2(1, 0), depth: overlapLeft, restitution: 0.7 };
  if (minOverlap === overlapRight) return { normal: new Vector2(-1, 0), depth: overlapRight, restitution: 0.7 };
  if (minOverlap === overlapTop) return { normal: new Vector2(0, 1), depth: overlapTop, restitution: 0.7 };
  return { normal: new Vector2(0, -1), depth: overlapBottom, restitution: 0.7 };
}

export function circularCollision(ball: Ball, circle: { x: number, y: number, radius: number }): Collision | null {
  const dx = ball.position.x - circle.x;
  const dy = ball.position.y - circle.y;
  const dist = Math.sqrt(dx * dx + dy * dy);
  const minDist = ball.radius + circle.radius;

  if (dist >= minDist) return null;
  const normal = new Vector2(dx / dist, dy / dist);
  const depth = minDist - dist;
  return { normal, depth, restitution: 0.8 };
}
