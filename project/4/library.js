function nextId(records) {
  let biggest = 0;
  for (const record of records) {
    if (record.id > biggest) biggest = record.id;
  }
  return biggest + 1;
}

class Library {
  constructor({ books, users, loans }) {
    this.books = books;
    this.users = users;
    this.loans = loans;
    this.currentUser = null;
  }

  find({ query = "", genre = "", sortKey, sortDir = 1 } = {}) {
    const result = [];
    const text = query.trim().toLowerCase();
    for (const book of this.books) {
      if (genre && book.genre !== genre) continue;
      if (book.title.toLowerCase().includes(text) || book.author.toLowerCase().includes(text)) {
        result.push(book);
      }
    }

    if (sortKey) {
      result.sort((left, right) => {
        const a = left[sortKey];
        const b = right[sortKey];
        if (typeof a === "string") return sortDir * a.localeCompare(b, "ru");
        return sortDir * (a - b);
      });
    }
    return result;
  }

  getActiveLoans(userId) {
    return this.loans.filter(item => item.userId === userId && item.returnedAt === null);
  }

  isAvailable(book) {
    if (!book.available) return false;
    return !this.loans.some(item => item.bookId === book.id && item.returnedAt === null);
  }

  takeBook(bookId) {
    if (!this.currentUser) throw new Error("Войдите, чтобы взять книгу");
    const book = this.books.find(item => item.id === bookId);
    if (!book) throw new Error("Книга не найдена");
    if (!this.isAvailable(book)) throw new Error("Книга уже выдана");

    this.loans.push({
      id: nextId(this.loans),
      userId: this.currentUser.id,
      bookId,
      takenAt: new Date().toISOString().slice(0, 10),
      returnedAt: null,
      rating: null
    });
    book.available = false;
  }

  login(login, password) {
    const reader = this.users.find(item => item.login === login);
    if (!reader || reader.password !== password) throw new Error("Неверный логин или пароль");
    this.currentUser = reader;
  }

  logout() {
    this.currentUser = null;
  }

  addBook(data) {
    const title = (data.title || "").trim();
    const author = (data.author || "").trim();
    const year = Number(data.year);
    const genres = ["Повесть", "Роман", "Фантастика"];

    if (title.length < 2) throw new Error("Введите хотя бы два символа в названии");
    if (!author) throw new Error("Заполните поле «Автор»");
    if (!Number.isInteger(year) || year < 1450 || year > 2026) {
      throw new Error("Нужен целый год от 1450 до 2026");
    }
    if (!genres.includes(data.genre)) throw new Error("Укажите жанр книги");

    this.books.push({
      id: nextId(this.books),
      title, author, year,
      genre: data.genre,
      condition: data.condition,
      available: data.available === true || data.available === "on",
      rating: 0
    });
  }

  getHistory(userId) {
    return this.loans.filter(item => item.userId === userId && item.returnedAt !== null);
  }

  returnBook(bookId) {
    if (!this.currentUser) throw new Error("Сначала войдите");
    const active = this.getActiveLoans(this.currentUser.id);
    const record = active.find(item => item.bookId === bookId);
    if (!record) throw new Error("Вы не брали эту книгу");
    record.returnedAt = new Date().toISOString().slice(0, 10);
    const book = this.books.find(item => item.id === bookId);
    book.available = true;
  }

  rateLoan(loanId, rating) {
    if (!this.currentUser) throw new Error("Сначала войдите");
    const history = this.getHistory(this.currentUser.id);
    const record = history.find(item => item.id === loanId);
    if (!record) throw new Error("Такой записи нет в вашей истории");
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("Выберите оценку от 1 до 5");
    }
    record.rating = rating;
  }
}
