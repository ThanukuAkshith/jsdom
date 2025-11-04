const rows = 5;
const cols = 4;

const container = document.getElementById("table-container");

const table = document.createElement("table");
table.className = "dynamic-table";

for (let r = 0; r < rows; r++) {
  const tr = document.createElement("tr");

  for (let c = 0; c < cols; c++) {
    const td = document.createElement("td");

    const img = document.createElement("img");
    img.src = "./v1.avif";
    img.alt = "Table Image";

    td.appendChild(img);
    tr.appendChild(td);
  }

  table.appendChild(tr);
}

container.appendChild(table);
