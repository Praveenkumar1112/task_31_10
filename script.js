document.getElementById("toggleBtn").addEventListener("click", function () {
  const nav = document.getElementById("navLinks");
  nav.classList.toggle("show");
});



let Row = null;

document.getElementById("employeeForm").addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById("empName").value;
  const age = document.getElementById("empAge").value;
  const salary = document.getElementById("empSalary").value;
  const dep = document.getElementById("empDept").value;

  if (!name) {
    alert("Enter your Name");
    return
  }
  if (!age) {
    alert("Enter your Age");
    return
  }
  if (!salary) {
    alert("Enter your Salary");
    return
  }
  if (!dep) {
    alert("Enter your Department");
    return
  }

  if (Row == null) {
    let table = document.getElementById("tabledata");
    let newrow = table.insertRow();

    let cell1 = newrow.insertCell(0);
    let cell2 = newrow.insertCell(1);
    let cell3 = newrow.insertCell(2);
    let cell4 = newrow.insertCell(3);
    let cell5 = newrow.insertCell(4);

    cell1.innerHTML = name;
    cell2.innerHTML = age;
    cell3.innerHTML = salary;
    cell4.innerHTML = dep;
    cell5.innerHTML = `
        <button class="btn btn-primary" onclick="editfrom(this)">Edit</button>
        <button class="btn btn-danger" onclick="deletefrom(this)">Delete</button>`
  }
  else {
    Row.cells[0].innerHTML = name;
    Row.cells[1].innerHTML = age;
    Row.cells[2].innerHTML = salary;
    Row.cells[3].innerHTML = dep;

    Row = null;
    document.getElementById("submit").innerText = "Add";
  }
  cleardata();
})

function cleardata() {
  document.getElementById("empName").value = "";
  document.getElementById("empAge").value = "";
  document.getElementById("empSalary").value = "";
  document.getElementById("empDept").value = "";

}

function editfrom(button) {
  Row = button.parentElement.parentElement
  document.getElementById("empName").value = Row.cells[0].innerHTML;
  document.getElementById("empAge").value = Row.cells[1].innerHTML;
  document.getElementById("empSalary").value = Row.cells[2].innerHTML;
  document.getElementById("empDept").value = Row.cells[3].innerHTML;
  document.getElementById("submit").textContent = "Update";

}

function deletefrom(button) {
  if (confirm("Are You Sure..."))
    Row = button.parentElement.parentElement
  document.getElementById("tabledata").deleteRow(Row.rowIndex);
}