export class Safe {
  private position: number;
  constructor() {
    this.position = 50;
  }
  get currentPosition(): number {
    return this.position;
  }
  rotate(clicks: number) {
    this.position += clicks;
    this.position %= 100;
    if (this.currentPosition < 0) {
      this.position += 100;
    }
  }
}
