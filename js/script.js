// -------------------------------------------------------------
// GET ELEMENTS FROM THE DOM
// -------------------------------------------------------------

// The form that adds employees
const form = document.getElementById("addForm");

// The table where employees will be displayed
const table = document.getElementById("employees");

// The <output> element that displays the employee count
const empCount = document.getElementById("empCount");

// Track how many employees are currently in the table
let count = 0;

// -------------------------------------------------------------
// ADD EMPLOYEE
// -------------------------------------------------------------
form.addEventListener("submit", (e) => {
  // Stop the default behavior (reloading page)
  e.preventDefault();

  // ---------------------------------------------------------
  // GET THE VALUES THE USER TYPED INTO THE FORM FIELDS
  // ---------------------------------------------------------
  const id = document.getElementById("id").value;
  const name = document.getElementById("name").value;
  const ext = document.getElementById("extension").value;
  const email = document.getElementById("email").value;
  const dept = document.getElementById("department").value;

  // ---------------------------------------------------------
  // INSERT A NEW ROW AT THE BOTTOM OF THE TABLE
  // (This works just like appendChild, but for table rows)
  // ---------------------------------------------------------
  let row = table.insertRow();

  // ---------------------------------------------------------
  // INSERT ONE CELL PER PIECE OF DATA
  // ---------------------------------------------------------
  let cellID = row.insertCell();
  let cellName = row.insertCell();
  let cellExt = row.insertCell();
  let cellMail = row.insertCell();
  let cellDept = row.insertCell();
  let cellDel = row.insertCell(); // this will hold the delete button

  // ---------------------------------------------------------
  // ADD TEXT NODES TO EACH CELL
  // createTextNode() keeps this 100% in DOM-land, no innerHTML
  // ---------------------------------------------------------
  cellID.appendChild(document.createTextNode(id));
  cellName.appendChild(document.createTextNode(name));
  cellExt.appendChild(document.createTextNode(ext));
  cellMail.appendChild(document.createTextNode(email));
  cellDept.appendChild(document.createTextNode(dept));

  // ---------------------------------------------------------
  // CREATE THE DELETE BUTTON IN ITS OWN CELL
  // ---------------------------------------------------------
  let deleteBtn = document.createElement("button");
  deleteBtn.className = "btn btn-danger btn-sm"; // bootstrap style only
  deleteBtn.appendChild(document.createTextNode("X"));

  cellDel.appendChild(deleteBtn);

  // ---------------------------------------------------------
  // RESET THE FORM SO USER CAN ADD ANOTHER EMPLOYEE
  // ---------------------------------------------------------
  form.reset();

  // ---------------------------------------------------------
  // RETURN CURSOR TO THE ID FIELD (FIRST INPUT)
  // ---------------------------------------------------------
  document.getElementById("id").focus();

  // ---------------------------------------------------------
  // UPDATE EMPLOYEE COUNT
  // ---------------------------------------------------------
  count++;
  empCount.value = count;
});

// -------------------------------------------------------------
// DELETE EMPLOYEE (EVENT DELEGATION ON THE TABLE)
// -------------------------------------------------------------
table.addEventListener("click", (e) => {
  // Make sure the user clicked a delete button
  if (e.target.tagName === "BUTTON") {
    // Confirm deletion
    if (confirm("Are you sure you want to delete this employee?")) {
      // The button lives inside a <td>, which lives in a <tr>
      let row = e.target.parentElement.parentElement;

      // Grab the row’s index inside the table
      let rowIndex = row.rowIndex;

      // Remove the row using deleteRow()
      table.deleteRow(rowIndex);

      // Decrement count and update the output
      count--;
      empCount.value = count;
    }
  }
});
