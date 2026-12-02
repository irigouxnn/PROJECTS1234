// 1.1
{
  const path = location.pathname;
  console.log("Адрес страницы", location.href);
  console.log("Имя файла", path.slice(path.lastIndexOf("/") + 1));
  console.log("Язык", navigator.language);
  console.log("Ширина и высота", window.innerWidth, window.innerHeight);
  console.log("Подключение к сети", navigator.onLine);

  let visitor = prompt("Введите имя");
  if (visitor === null) visitor = "Аноним";
  console.log(visitor);

  setTimeout(() => {
    location.hash = "my";
    setTimeout(() => { location.hash = "catalog"; }, 3000);
  }, 3000);
}

// 1.2
{
  function countChildren(element) {
    console.log(element.tagName, element.id, element.childNodes.length, element.children.length);
  }
  // В childNodes входят также текстовые узлы между тегами, в children только элементы.
  countChildren(document.querySelector("nav"));
  const list = document.getElementById("my-list");
  countChildren(list);
  countChildren(document.getElementById("my"));
  countChildren(document.querySelector("main"));
  console.log(list.firstChild.nodeType, list.lastChild.nodeType);
}

// 1.3
{
  const table = document.getElementById("books");
  const headings = [];
  for (const cell of table.tHead.rows[0].cells) {
    headings.push(cell.textContent);
  }
  console.log(headings);
  const tbody = table.tBodies[0];
  console.log(tbody.rows[2].cells[1].textContent);
  for (let i = 0; i < tbody.rows.length; i++) {
    const cells = tbody.rows[i].cells;
    console.log(cells[0].textContent + " — " + cells[2].textContent);
  }
  console.log(tbody.lastElementChild.firstElementChild.textContent);
  let current = tbody.firstElementChild;
  while (current) {
    console.log(current.dataset.id);
    current = current.nextElementSibling;
  }
}

// 1.4
{
  const rows = Array.from(document.querySelectorAll("tr.book"));
  const title = row => row.cells[0].textContent;
  console.log(1, rows.map(title));
  console.log(2, document.querySelectorAll('tr[data-available="true"]').length);
  console.log(3, rows.filter(row => row.dataset.available === "false").map(title));
  console.log(4, document.querySelectorAll('tr[data-genre="Фантастика"]'));
  const byAuthor = rows.filter(row => row.cells[1].textContent.includes("Булгаков"));
  console.log(5, byAuthor.map(title));
  console.log(6, document.querySelector("tbody tr:last-child"));
  console.log(7, document.querySelectorAll("tbody tr:nth-child(even)"));
  console.log(8, document.querySelectorAll("th[data-sort]"));
  console.log(9, document.querySelectorAll('a[href^="#"]'));
  console.log(10, document.querySelectorAll("#add-form [required]"));
}

// 1.5 (1)
{
  const body = document.querySelector("#books tbody");
  body.textContent = "";
  console.log(document.getElementsByClassName("book").length);
}

// 1.5 (2)
{
  document.querySelectorAll("tr.book").forEach(row => row.remove());
  console.log(document.getElementsByClassName("book").length);
}
