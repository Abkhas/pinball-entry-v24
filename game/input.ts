export interface ControlSettings {
  leftFlipper: { up: string, down: string };
  rightFlipper: { up: string, down: string };
  launch: string;
}

export class InputHandler {
  keys: Set<string>;
  settings: ControlSettings;

  constructor() {
    this.keys = new Set();
    this.settings = {
      leftFlipper: {
        up: 'KeyA',
        down: 'KeyZ',
      },
      rightFlipper: {
        up: 'KeyK',
        down: 'KeyM',
      },
      launch: 'Space',
    };
  }

  setKey(code: string, pressed: boolean) {
    if (pressed) {
      this.keys.add(code);
    } else {
      this.keys.delete(code);
    }
  }

  isKeyPressed(code: string): boolean {
    return this.keys.has(code);
  }

  isLeftFlipperUp(): boolean {
    return this.isKeyPressed(this.settings.leftFlipper.up);
  }

  isLeftFlipperDown(): boolean {
    return this.isKeyPressed(this.settings.leftFlipper.down);
  }

  isRightFlipperUp(): boolean {
    return this.isKeyPressed(this.settings.rightFlipper.up);
  }

  isRightFlipperDown(): boolean {
    return this.isKeyPressed(this.settings.rightFlipper.down);
  }

  isLaunchPressed(): boolean {
    return this.isKeyPressed(this.settings.launch);
  }

  setKeyBindings(settings: Partial<ControlSettings>) {
    this.settings = { ...this.settings, ...settings };
  }
}
