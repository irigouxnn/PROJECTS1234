// 3.1
{
  const tbody = document.getElementById("books").tBodies[0];
  tbody.prepend(tbody.lastElementChild);
  console.log(tbody.firstElementChild.cells[0].textContent);
  const ordered = Array.from(tbody.rows);
  ordered.sort((first, second) =>
    first.cells[0].textContent.localeCompare(second.cells[0].textContent, "ru")
  );
  tbody.append(...ordered);

  const pattern = document.createElement("template");
  pattern.content.append(document.createElement("li"));
  const list = document.getElementById("my-list");
  for (const title of ["Война и мир", "Собачье сердце"]) {
    const fragment = pattern.content.cloneNode(true);
    fragment.firstElementChild.textContent = title;
    list.append(fragment);
  }
}

// 3.2
{
  const login = document.getElementById("login");
  const opener = document.getElementById("login-btn");
  function setOpen(open) {
    login.classList.toggle("hidden", !open);
    opener.textContent = open ? "Закрыть" : "Войти";
  }
  opener.addEventListener("click", () => setOpen(login.classList.contains("hidden")));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });

  function showTitle() { console.log("Первый обработчик заголовка"); }
  function showTag() { console.log("Второй обработчик заголовка"); }
  const heading = document.querySelector("h1");
  heading.addEventListener("click", showTitle);
  heading.addEventListener("click", showTag);
  heading.removeEventListener("click", showTag);
  document.addEventListener("click", event => {
    console.log(event.type, event.target.tagName, event.clientX, event.clientY);
  });
}

// 3.3
{
  const titles = list => list.map(book => book.title);
  console.log(library.find().length);
  console.log(titles(library.find({ query: "БУЛ" })));
  console.log(library.find({ genre: "Повесть" }).length);
  console.log(library.find({ query: "гипер", genre: "Роман" }).length);
  console.log(titles(library.find({ sortKey: "title" })));
  console.log(library.find({ sortKey: "year", sortDir: -1 })[0].title);
  console.log(library.books[0].title);
}
