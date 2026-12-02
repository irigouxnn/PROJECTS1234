const library = new Library({ books, users, loans });
library.currentUser = users[0];

const search = document.getElementById("search-form");
const state = { query: "", genre: "", sortKey: "", sortDir: 1 };

function createRow(book) {
  const row = document.createElement("tr");
  row.className = "book";
  row.dataset.id = book.id;
  row.dataset.genre = book.genre;
  const available = library.currentUser ? library.isAvailable(book) : book.available;
  row.dataset.available = available;

  for (const field of ["title", "author", "year", "genre", "rating"]) {
    const cell = row.insertCell();
    cell.className = field;
    cell.textContent = book[field];
  }
  const button = document.createElement("button");
  button.type = "button";
  button.className = "take";
  button.textContent = available ? "Взять" : "Выдана";
  button.disabled = !available;
  button.addEventListener("click", () => take(book.id));
  row.insertCell().append(button);
  return row;
}

function renderCatalog(list) {
  const table = document.getElementById("books");
  table.tBodies[0].replaceChildren(...list.map(createRow));
}

function readFilter() {
  state.query = search.elements.q.value;
  state.genre = search.elements.genre.value;
  refresh();
}

function sortBy(key) {
  if (state.sortKey === key) {
    state.sortDir *= -1;
  } else {
    state.sortKey = key;
    state.sortDir = 1;
  }
  refresh();
}

search.elements.q.addEventListener("input", readFilter);
search.elements.genre.addEventListener("change", readFilter);
search.addEventListener("submit", event => {
  event.preventDefault();
  readFilter();
});

document.querySelectorAll("th[data-sort]").forEach(header => {
  header.addEventListener("click", () => sortBy(header.dataset.sort));
});

function renderMyBooks() {
  const list = document.getElementById("my-list");
  list.replaceChildren();
  if (!library.currentUser) return;
  const active = library.getActiveLoans(library.currentUser.id);
  for (const record of active) {
    const book = library.books.find(item => item.id === record.bookId);
    const item = document.createElement("li");
    item.dataset.bookId = book.id;
    item.textContent = book.title + " — взята " + record.takenAt;
    list.append(item);
  }
}

function take(bookId) {
  try {
    library.takeBook(bookId);
    refresh();
  } catch (error) {
    alert(error.message);
  }
}

function refresh() {
  const user = library.currentUser;
  document.getElementById("reader").textContent = user ? "Читатель: " + user.name : "Гость";
  renderCatalog(library.find(state));
  renderMyBooks();
}

refresh();
