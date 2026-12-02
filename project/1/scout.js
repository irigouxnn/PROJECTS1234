// 1.6
function getBookRows() {
  return Array.from(document.querySelectorAll("tr.book"));
}

function getRowByBookId(id) {
  for (const row of getBookRows()) {
    if (row.dataset.id === String(id)) return row;
  }
  return null;
}

function getAvailableTitles() {
  return getBookRows()
    .filter(row => row.dataset.available === "true")
    .map(row => row.cells[0].textContent);
}

function findByAuthor(text) {
  const result = [];
  for (const row of getBookRows()) {
    const author = row.cells[1].textContent.toLowerCase();
    if (author.includes(text.toLowerCase())) result.push(row.cells[0].textContent);
  }
  return result;
}

function getRowFromButton(btn) {
  return btn.closest("tr.book");
}

function readBooks() {
  const books = [];
  for (const row of getBookRows()) {
    const cells = row.cells;
    books.push({
      id: Number(row.dataset.id),
      title: cells[0].textContent,
      author: cells[1].textContent,
      year: Number(cells[2].textContent),
      genre: cells[3].textContent,
      rating: Number(cells[4].textContent),
      available: row.dataset.available === "true"
    });
  }
  return books;
}
