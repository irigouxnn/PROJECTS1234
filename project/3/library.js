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
}
