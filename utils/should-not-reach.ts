export class ShouldNotReachError extends Error {
  constructor() {
    super("SHOULD NOT BE HERE - SOMETHING WENT WRONG");
  }
}
