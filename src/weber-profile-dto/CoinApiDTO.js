export class CoinApiDTO {
  #id;
  #authenticated;
  #email;
  #collection;
  #createdAt;

  constructor(data) {
    //User
    this.#id = data.id;
    this.#authenticated = data.email ? true : false;
    this.#email = data.email;
    this.#collection = data.collection;
    this.#createdAt = data.createdAt;
  }
  #shortId = (id, head = 8, tail = 8) =>
      `${id?.slice(0, head)}…${id?.slice(-tail)}`;

  to() {
    return {
      user: {
        id: this.#shortId(this.#id),
        authenticated: this.#authenticated,
        email: this.#email,
        favorites: this.#collection?.favorites,
        archive: this.#collection?.archive,
        createdAt: this.#createdAt
          ? new Date(this.#createdAt).toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
            })
          : "—",
      },
    };
  }

  static from(data) {
    return new CoinApiDTO(data);
  }
}
