
export class InvalidShortenedUrl extends Error {
  constructor() {
    super(`Invalid shortened url format`);
  }
}
