const library = new Library({ books, users, loans });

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

const table = document.getElementById("books");
const loginPanel = document.getElementById("login");
const loginForm = document.getElementById("login-form");
const addForm = document.getElementById("add-form");
const myList = document.getElementById("my-list");
const historyList = document.getElementById("history");
const enterButton = document.getElementById("login-btn");
const exitButton = document.getElementById("logout-btn");

function showMessage(text, failed = false) {
  const box = document.getElementById("message");
  box.textContent = text;
  box.classList.toggle("error", failed);
}

function showLogin(open) {
  loginPanel.classList.toggle("hidden", !open);
  enterButton.textContent = open ? "Закрыть" : "Войти";
  document.getElementById("login-error").textContent = "";
  if (open) loginForm.elements.login.focus();
}

function renderAuth() {
  const user = library.currentUser;
  document.getElementById("reader").textContent = user ? "Читатель: " + user.name : "Гость";
  enterButton.classList.toggle("hidden", user !== null);
  exitButton.classList.toggle("hidden", user === null);
}

function loanItem(record) {
  const book = library.books.find(item => item.id === record.bookId);
  const li = document.createElement("li");
  li.dataset.loanId = record.id;
  li.dataset.bookId = record.bookId;

  if (record.returnedAt === null) {
    li.textContent = book.title + " — взята " + record.takenAt + " ";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "return";
    button.textContent = "Вернуть";
    li.append(button);
  } else {
    li.textContent = book.title + " — возвращена " + record.returnedAt + " ";
    const select = document.createElement("select");
    select.setAttribute("aria-label", "Оценка за книгу «" + book.title + "»");
    select.add(new Option("Выбрать оценку", ""));
    select.options[0].disabled = true;
    for (let score = 1; score <= 5; score++) {
      select.add(new Option(score + " из 5", String(score)));
    }
    select.value = record.rating === null ? "" : String(record.rating);
    li.append(select);
  }
  return li;
}

function renderMyBooks() {
  myList.replaceChildren();
  historyList.replaceChildren();
  if (library.currentUser) {
    const id = library.currentUser.id;
    myList.append(...library.getActiveLoans(id).map(loanItem));
    historyList.append(...library.getHistory(id).map(loanItem));
  }
}

function refresh() {
  renderCatalog(library.find(state));
  renderAuth();
  renderMyBooks();
}

function act(fn, message) {
  try {
    fn();
    refresh();
    showMessage(message);
  } catch (error) {
    showMessage(error.message, true);
  }
}

table.tHead.addEventListener("click", event => {
  const header = event.target.closest("th[data-sort]");
  if (!header) return;
  sortBy(header.dataset.sort);
});

table.tBodies[0].addEventListener("click", event => {
  const button = event.target.closest(".take");
  if (!button) return;
  const id = Number(button.closest("tr").dataset.id);
  act(() => library.takeBook(id), "Вы взяли книгу");
});

document.getElementById("auth").addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button === enterButton) {
    showLogin(loginPanel.classList.contains("hidden"));
  }
  if (button === exitButton) {
    library.logout();
    showLogin(false);
    refresh();
    showMessage("Вы вышли из библиотеки");
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !loginPanel.classList.contains("hidden")) {
    showLogin(false);
    enterButton.focus();
  }
});

loginForm.addEventListener("submit", event => {
  event.preventDefault();
  const fields = loginForm.elements;
  try {
    library.login(fields.login.value.trim(), fields.password.value);
    loginForm.reset();
    showLogin(false);
    refresh();
    showMessage("Вход выполнен");
  } catch (error) {
    document.getElementById("login-error").textContent = error.message;
  }
});

addForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(addForm));
  data.available = addForm.elements.available.checked;
  try {
    library.addBook(data);
    addForm.reset();
    refresh();
    showMessage("Книга добавлена в каталог");
  } catch (error) {
    document.getElementById("add-error").textContent = error.message;
  }
});

addForm.addEventListener("reset", () => {
  document.getElementById("add-error").textContent = "";
});

myList.addEventListener("click", event => {
  const button = event.target.closest("button.return");
  if (!button) return;
  const id = Number(button.closest("li").dataset.bookId);
  act(() => library.returnBook(id), "Книга возвращена");
});

historyList.addEventListener("change", event => {
  if (!event.target.matches("select")) return;
  const id = Number(event.target.closest("li").dataset.loanId);
  const value = Number(event.target.value);
  act(() => library.rateLoan(id, value), "Оценка записана");
});

refresh();
