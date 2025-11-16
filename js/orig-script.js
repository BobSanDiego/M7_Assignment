"use strict";
/* prettier-ignore */
document.addEventListener("DOMContentLoaded", () => {
  console.log("%cM6_Assignment_BobReap loaded.","color: limegreen; font-weight: bold;");
  const $ = (s) => document.querySelector(s);
  const log = (x) => console.log(x);
  const form = $("#empForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const [id, name, ext, email, department] = [      "#id","#name","#ext","#email","#department",].map((s) => $(s).value.trim());
    log({ id, name, ext, email, department });
  });
});

// =========================================================
// Employee Management System (Module 7 Assignment)
// =========================================================

// --- 1. Initialization ---
// Get references to DOM elements
const form = document.getElementById("addForm");
const empTable = document.getElementById("employees");
const empCount = document.getElementById("empCount");
let count = 0; // keeps track of total employees

// --- 2. Add Employee ---
form.addEventListener("submit", (e) => {
  e.preventDefault(); // prevent form from refreshing page

  // --- Get field values ---
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const ext = document.getElementById("extension").value;
  const email = document.getElementById("email").value;
  const dept = document.getElementById("department").value;

  // --- Insert a new row into the employee table ---
  let row = empTable.insertRow();

  // Create and fill cells for each field
  let cellID = row.insertCell();
  cellID.appendChild(document.createTextNode(id));

  let cellName = row.insertCell();
  cellName.appendChild(document.createTextNode(name));

  let cellExt = row.insertCell();
  cellExt.appendChild(document.createTextNode(ext));

  let cellEmail = row.insertCell();
  cellEmail.appendChild(document.createTextNode(email));

  let cellDept = row.insertCell();
  cellDept.appendChild(document.createTextNode(dept));

  // --- Create Delete button in last cell ---
  let cellDelete = row.insertCell();
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.className = "btn btn-danger btn-sm";
  cellDelete.appendChild(deleteBtn);

  // --- Update count ---
  count++;
  empCount.textContent = count;

  // --- Reset form ---
  form.reset();
  document.getElementById("id").focus();
});

// --- 3. Delete Employee ---
empTable.addEventListener("click", (e) => {
  // Check if a delete button was clicked
  if (e.target.tagName === "BUTTON") {
    if (confirm("Are you sure you want to delete this employee?")) {
      // Find the closest <tr> (table row)
      let row = e.target.closest("tr");
      // Delete the row from the table
      empTable.deleteRow(row.rowIndex);
      // Update count
      count--;
      empCount.textContent = count;
    }
  }
});
