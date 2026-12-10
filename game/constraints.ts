export class RectangularConstraint {
  x: number;
  y: number;
  width: number;
  height: number;

  constructor(x: number, y: number, width: number, height: number) {
    this.x = x;
    this.y = y;
    this.width = width;
    this.height = height;
  }
}

export class CircularConstraint {
  x: number;
  y: number;
  radius: number;

  constructor(x: number, y: number, radius: number) {
    this.x = x;
    this.y = y;
    this.radius = radius;
  }
}

export class RampConstraint {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  id: string;

  constructor(x1: number, y1: number, x2: number, y2: number, id: string) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;
    this.id = id;
  }
}
