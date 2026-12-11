export class CoinApi {
  #overlay;
  #coin;
  #details;

  constructor(data) {
    this.#overlay = data.overlay;
    this.#coin = data.coin;
    this.#details = data.details;
  }

  to() {
    return {
      overlay: this.#overlay,
      coin: this.#coin,
      details: this.#details,
    };
  }

  static from(data) {
    return new CoinApi(data);
  }
}
