import { RectangularConstraint, CircularConstraint } from './constraints';

export interface Target {
  x: number;
  y: number;
  width: number;
  height: number;
  score: number;
  color: string;
  label: string;
  type: TargetType;
  multiplier: number;
}

export type TargetType = 'bumper' | 'dropzone' | 'ramp' | 'spinner' | 'drain';

export interface Ramp {
  id: string;
  start: { x: number, y: number };
  end: { x: number, y: number };
  score: number;
  captured: boolean;
  pending: boolean;
  captureComplete: boolean;
  checkpoints: { x: number, y: number, radius: number }[];
}

export interface Spinner {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  scorePerRev: number;
}

export interface DropZone {
  id: string;
  enable: boolean;
  score: number;
  time: number;
}

export class ClockworkTable {
  width: number;
  height: number;
  targets: Target[];
  ramps: Ramp[];
  spinners: Spinner[];
  dropZones: DropZone[];
  bumpers: CircularConstraint[];
  walls: RectangularConstraint[];

  constructor(width: number, height: number) {
    this.width = width;
    this.height = height;

    const cyan = '#4169E1';
    const gold = '#FFD700';
    const brass = '#B87333';
    const silver = '#C0C0C0';
    const ruby = '#DC143C';
    const emerald = '#50C878';
    const ivory = '#FFFFF0';
    const magenta = '#FF00FF';
    const electricBlue = '#00BFFF';
    const rose = '#FF007F';
    const chartreuse = '#7FFF00';
    const maroon = '#800000';
    const midnightBlue = '#191970';
    const slateGray = '#708090';

    this.targets = [
      { x: 180, y: 750, width: 20, height: 80, score: 10, color: gold, label: 'GEAR+10', type: 'bumper', multiplier: 1 },
      { x: 50, y: 680, width: 20, height: 80, score: 10, color: gold, label: 'GEAR+10', type: 'bumper', multiplier: 1 },
      { x: 310, y: 680, width: 20, height: 80, score: 10, color: gold, label: 'GEAR+10', type: 'bumper', multiplier: 1 },

      { x: 125, y: 650, width: 25, height: 80, score: 25, color: brass, label: 'SPR+25', type: 'bumper', multiplier: 1 },
      { x: 265, y: 650, width: 25, height: 80, score: 25, color: brass, label: 'SPR+25', type: 'bumper', multiplier: 1 },

      { x: 70, y: 580, width: 25, height: 25, score: 50, color: silver, label: 'PIN+50', type: 'bumper', multiplier: 1 },
      { x: 205, y: 580, width: 25, height: 25, score: 50, color: silver, label: 'PIN+50', type: 'bumper', multiplier: 1 },
      { x: 340, y: 580, width: 25, height: 25, score: 50, color: silver, label: 'PIN+50', type: 'bumper', multiplier: 1 },

      { x: 125, y: 480, width: 80, height: 25, score: 100, color: emerald, label: 'PEND+100', type: 'bumper', multiplier: 1 },
      { x: 255, y: 480, width: 80, height: 25, score: 100, color: emerald, label: 'PEND+100', type: 'bumper', multiplier: 1 },

      { x: 50, y: 400, width: 25, height: 25, score: 500, color: ruby, label: 'ESC+500', type: 'bumper', multiplier: 1 },
      { x: 185, y: 400, width: 25, height: 25, score: 500, color: ruby, label: 'ESC+500', type: 'bumper', multiplier: 1 },
      { x: 320, y: 400, width: 25, height: 25, score: 500, color: ruby, label: 'ESC+500', type: 'bumper', multiplier: 1 },

      { x: 125, y: 300, width: 80, height: 25, score: 1000, color: magenta, label: 'GRAND+1000', type: 'bumper', multiplier: 1 },
      { x: 255, y: 300, width: 80, height: 25, score: 1000, color: magenta, label: 'GRAND+1000', type: 'bumper', multiplier: 1 },

      { x: 70, y: 220, width: 25, height: 80, score: 2000, color: chartreuse, label: 'MAIN+2000', type: 'bumper', multiplier: 1 },
      { x: 205, y: 220, width: 25, height: 80, score: 2000, color: chartreuse, label: 'MAIN+2000', type: 'bumper', multiplier: 1 },
      { x: 340, y: 220, width: 25, height: 80, score: 2000, color: chartreuse, label: 'MAIN+2000', type: 'bumper', multiplier: 1 },

      { x: 125, y: 120, width: 80, height: 25, score: 5000, color: electricBlue, label: 'JACK+5000', type: 'bumper', multiplier: 1 },
      { x: 255, y: 120, width: 80, height: 25, score: 5000, color: electricBlue, label: 'JACK+5000', type: 'bumper', multiplier: 1 },

      { x: 100, y: 130, width: 25, height: 60, score: 0, color: midnightBlue, label: 'WIND+4000', type: 'dropzone', multiplier: 1 },
      { x: 170, y: 140, width: 25, height: 50, score: 0, color: midnightBlue, label: 'WIND+3000', type: 'dropzone', multiplier: 1 },
      { x: 240, y: 130, width: 25, height: 60, score: 0, color: midnightBlue, label: 'WIND+4000', type: 'dropzone', multiplier: 1 },
    ];

    this.ramps = [
      {
        id: 'ramp1',
        start: { x: 140, y: 500 },
        end: { x: 140, y: 100 },
        score: 20000,
        captured: false,
        pending: false,
        captureComplete: false,
        checkpoints: [
          { x: 140, y: 500, radius: 15 },
          { x: 140, y: 300, radius: 15 },
          { x: 140, y: 120, radius: 15 },
        ],
      },
      {
        id: 'ramp2',
        start: { x: 220, y: 500 },
        end: { x: 220, y: 100 },
        score: 20000,
        captured: false,
        pending: false,
        captureComplete: false,
        checkpoints: [
          { x: 220, y: 500, radius: 15 },
          { x: 220, y: 300, radius: 15 },
          { x: 220, y: 120, radius: 15 },
        ],
      },
    ];

    this.spinners = [
      {
        id: 'spinner1',
        x: 120,
        y: 620,
        width: 120,
        height: 30,
        rotation: 0,
        scorePerRev: 500,
      },
      {
        id: 'spinner2',
        x: 260,
        y: 620,
        width: 120,
        height: 30,
        rotation: 0,
        scorePerRev: 500,
      },
    ];

    this.dropZones = [
      { id: 'drop1', enable: false, score: 10000, time: 0 },
      { id: 'drop2', enable: false, score: 15000, time: 0 },
      { id: 'drop3', enable: false, score: 10000, time: 0 },
    ];

    this.bumpers = this.targets.filter(t => t.type === 'bumper').map(t => ({
      x: t.x,
      y: t.y,
      radius: Math.max(t.width, t.height) / 2,
    }));

    this.walls = [
      { x: 0, y: 0, width: width, height: 0 },
      { x: 0, y: height, width: width, height: 0 },
      { x: 0, y: 0, width: 0, height: height },
      { x: width, y: 0, width: 0, height: height },
      { x: width * 0.45, y: 0, width: width * 0.1, height: height },
    ];
  }
}
