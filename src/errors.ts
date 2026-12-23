/** Thrown by the `...OrThrow` helpers when no wilaya matches. */
export class WilayaNotFoundError extends Error {
  /** The value that was looked up. */
  readonly query: string | number;

  constructor(message: string, query: string | number) {
    super(message);
    this.name = "WilayaNotFoundError";
    this.query = query;
  }
}
