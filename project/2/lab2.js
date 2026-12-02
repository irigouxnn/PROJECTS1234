// 2.1
{
  document.querySelector("h1").textContent = "Библиотека колледжа";
  document.querySelector("#year").textContent = new Date().getFullYear();

  const auth = document.querySelector("#auth");
  const exitLink = ' <a href="#">Выйти</a>';
  function greet(name) {
    auth.textContent = "Здравствуйте, " + name + "!";
    auth.insertAdjacentHTML("beforeend", exitLink);
    console.log(auth.textContent);
  }
  greet("Анна");
  greet("<b>Анна</b>");
  // textContent показывает теги как текст, а innerHTML выделяет имя жирным.
  auth.innerHTML = "Здравствуйте, <b>Анна</b>!";
  auth.insertAdjacentHTML("beforeend", exitLink);
  console.log(auth.innerHTML);
}

// 2.2
{
  const headings = document.querySelectorAll("th[data-sort]");
  headings.forEach(cell => console.log(cell.dataset.sort));
  for (const button of document.querySelectorAll("button.take")) {
    button.title = button.disabled ? "Книга выдана" : "Взять книгу";
  }
  const returned = document.querySelector('.book[data-id="6"]');
  const button = returned.querySelector("button");
  returned.dataset.available = "true";
  button.disabled = false;
  button.textContent = "Взять";
  button.title = "Взять книгу";
}

// 2.3
{
  const rows = document.querySelectorAll("tr.book");
  rows.forEach(row => {
    if (Number(row.cells[4].textContent) >= 4.5) row.classList.add("highlight");
  });
  const form = document.getElementById("login");
  form.classList.remove("hidden");
  console.log("Вход открыт", !form.classList.contains("hidden"));
  form.classList.add("hidden");
  console.log(rows[0].classList.contains("highlight"), rows[0].className);

  const issued = document.querySelectorAll('tr[data-available="false"]');
  issued.forEach(row => { row.style.opacity = "0.5"; });
  issued.forEach(row => row.style.removeProperty("opacity"));
}

// 2.4
{
  function makeItem(title) {
    const item = document.createElement("li");
    item.textContent = title;
    return item;
  }
  const list = document.querySelector("#my-list");
  const first = makeItem("Война и мир");
  const last = makeItem("Гиперион");
  const second = makeItem("Собачье сердце");
  list.append(last);
  list.prepend(first);
  first.after(second);
  last.remove();
  second.replaceWith(makeItem("Солярис"));

  const tbody = document.getElementById("books").tBodies[0];
  const row = tbody.rows[0].cloneNode(true);
  row.dataset.id = "7";
  row.cells[0].textContent = "Копия";
  tbody.append(row);
}

// 2.5
function createRow(book) {
  const row = document.createElement("tr");
  row.className = "book";
  row.dataset.id = book.id;
  row.dataset.genre = book.genre;
  const available = book.available;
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

{
  const newestFirst = books.slice().sort((a, b) => b.year - a.year);
  const examples = [
    books,
    books.filter(book => book.available),
    books.filter(book => book.genre === "Роман"),
    newestFirst,
    [],
    [{ ...books[0], title: "<i>Тест</i>" }]
  ];
  for (const example of examples) {
    renderCatalog(example);
    console.log(Array.from(document.querySelectorAll("#books .title"), cell => cell.textContent));
  }
}

// 2.6
function renderMyBooks(userId) {
  const list = document.getElementById("my-list");
  list.replaceChildren();
  for (const loan of loans) {
    if (loan.userId !== userId || loan.returnedAt !== null) continue;
    const book = books.find(item => item.id === loan.bookId);
    const item = document.createElement("li");
    item.dataset.bookId = book.id;
    item.textContent = book.title + " — взята " + loan.takenAt;
    list.append(item);
  }
}

for (const id of [1, 2, 99]) {
  renderMyBooks(id);
  console.log(id, Array.from(document.querySelectorAll("#my-list li"), item => item.textContent));
}
