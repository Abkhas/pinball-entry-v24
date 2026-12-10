import { Vector2 } from './math';

export class Camera {
  position: Vector2;
  zoom: number;
  targetZoom: number;
  targetPosition: Vector2;

  constructor(x: number, y: number, zoom: number = 1) {
    this.position = new Vector2(x, y);
    this.zoom = zoom;
    this.targetZoom = zoom;
    this.targetPosition = new Vector2(x, y);
  }

  update(dt: number) {
    this.zoom += (this.targetZoom - this.zoom) * 0.1 * dt;
    this.position.x += (this.targetPosition.x - this.position.x) * 0.1 * dt;
    this.position.y += (this.targetPosition.y - this.position.y) * 0.1 * dt;
  }

  lookAt(x: number, y: number, zoom: number = this.zoom) {
    this.targetPosition.x = x;
    this.targetPosition.y = y;
    if (zoom !== undefined) {
      this.targetZoom = zoom;
    }
  }

  applyTransform(width: number, height: number) {
    return {
      x: width / 2 - this.position.x * this.zoom,
      y: height / 2 - this.position.y * this.zoom,
      zoom: this.zoom,
    };
  }
}
