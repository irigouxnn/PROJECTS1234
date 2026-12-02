// 4.1 (1)
{
  library.currentUser = null;
  refresh();
  const table = document.getElementById("books");
  const catalog = document.getElementById("catalog");

  catalog.addEventListener("click", () => console.log("catalog capture"), true);
  catalog.addEventListener("click", () => console.log("catalog"));
  table.tBodies[0].addEventListener("click", () => console.log("TBODY"));
  table.addEventListener("click", () => console.log("books"));
  document.body.addEventListener("click", () => console.log("BODY"));
}

// 4.1 (2)
{
  library.currentUser = null;
  refresh();
  function stopHere(event) {
    console.log("TBODY");
    event.stopPropagation();
  }
  document.querySelector("#books tbody").addEventListener("click", stopHere);
  document.body.addEventListener("click", () => console.log("BODY"));
}
