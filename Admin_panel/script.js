const rowsPerPage = 10;
const table = document.querySelector(".report-table tbody");
const rows = table.querySelectorAll("tr");
const pagination = document.getElementById("pagination");

let currentPage = 1;

function displayRows(page) {
  let start = (page - 1) * rowsPerPage;
  let end = start + rowsPerPage;

  rows.forEach((row, index) => {
    row.style.display =
      index >= start && index < end ? "" : "none";
  });
}

function setupPagination() {
  pagination.innerHTML = "";

  let pageCount = Math.ceil(rows.length / rowsPerPage);

  for (let i = 1; i <= pageCount; i++) {
    let dot = document.createElement("button");

    dot.classList.add("page-dot");

    if (i === currentPage) {
      dot.classList.add("active");
    }

    dot.addEventListener("click", function () {
      currentPage = i;
      displayRows(currentPage);
      setupPagination();
    });

    pagination.appendChild(dot);
  }
}

displayRows(currentPage);
setupPagination();
  // ── Logout ──────────────────────────────────────────────

  
function logout() {
  localStorage.removeItem("user"); // clear login data (if any)
  sessionStorage.clear();
  alert("'Are you sure you want to logout?'");
}