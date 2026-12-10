import { Vector2 } from './math';

export class Flipper {
  x: number;
  y: number;
  length: number;
  width: number;
  maxAngle: number;
  minAngle: number;
  currentAngle: number;
  targetAngle: number;
  horizontal: boolean;

  constructor(x: number, y: number, length: number, maxAngle: number, horizontal: boolean) {
    this.x = x;
    this.y = y;
    this.length = length;
    this.width = 20;
    this.maxAngle = maxAngle;
    this.minAngle = maxAngle;
    this.currentAngle = 0;
    this.targetAngle = 0;
    this.horizontal = horizontal;

    if (!horizontal) {
      this.maxAngle = -45 * (Math.PI / 180);
      this.minAngle = 45 * (Math.PI / 180);
    }
    this.currentAngle = this.minAngle;
  }

  update(dt: number, isPressed: boolean) {
    const speed = dt * 10;
    if (isPressed) {
      this.targetAngle = this.maxAngle;
    } else {
      this.targetAngle = this.minAngle;
    }

    if (this.currentAngle < this.targetAngle) {
      this.currentAngle = Math.min(this.currentAngle + speed, this.targetAngle);
    } else {
      this.currentAngle = Math.max(this.currentAngle - speed, this.targetAngle);
    }
  }

  getTipPosition(): Vector2 {
    const dir = new Vector2(Math.cos(this.currentAngle), Math.sin(this.currentAngle));
    return new Vector2(this.x + dir.x * this.length, this.y + dir.y * this.length);
  }

  getMidPosition(): Vector2 {
    return new Vector2(this.x, this.y);
  }

  getLength(): number {
    return this.length;
  }
}

export class FlipperPair {
  left: Flipper;
  right: Flipper;

  constructor(x: number, y: number) {
    this.left = new Flipper(x - 60, y, 90, 30 * (Math.PI / 180), false);
    this.right = new Flipper(x + 60, y, 90, 30 * (Math.PI / 180), false);
  }

  update(dt: number, leftUp: boolean, rightUp: boolean) {
    this.left.update(dt, leftUp);
    this.right.update(dt, rightUp);
  }

  getLeft(): Flipper {
    return this.left;
  }

  getRight(): Flipper {
    return this.right;
  }
}
