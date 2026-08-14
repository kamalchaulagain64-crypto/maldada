let studentsArray = [];
let editindex = -1;

function deletestudent(index) {
  studentsArray.splice(index, 1);
  displaystudent();
}
function editstudent(index) {
  editindex = index;

  document.getElementById("name").value = studentsArray[index].name;
  document.getElementById("email").value = studentsArray[index].email;
  document.getElementById("contact").value = studentsArray[index].contact;
  document.getElementById("address").value = studentsArray[index].address;
  document.getElementById("faculty").value = studentsArray[index].faculty;
  document.getElementById("semester").value = studentsArray[index].semester;

}

function displaystudent() {
  const tableBody = document.getElementById("studentTableBody");
  tableBody.innerHTML = "";

  studentsArray.forEach(function (student, index) {
    tableBody.innerHTML += `
        <tr>
            <td>${student.name}</td>
            <td>${student.email}</td>
            <td>${student.contact}</td>
            <td>${student.address}</td>
            <td>${student.faculty}</td>
            <td>${student.semester}</td>
            <td>
            <button onclick="deletestudent(${index})">Delete</button>
            <button onclick="editstudent(${index})">Edit</button>
            <button onclick="viewstudent(${index})">view<button>
            </td>
            </tr>
    `;
  })
}
function viewstudent(index) {
  console.log(studentsArray[index]);
  localStorage.setItem("selectedstudent", JSON.stringify(studentsArray[index]));
  window.location.href = "Detail.html";
  document.getElementById("stname").textContent = student.name;
  document.getElementById("stemail").textContent = student.email;
  document.getElementById("stcontact").textContent = student.contact;
  document.getElementById("stfaculty").textContent = student.faculty;
  document.getElementById("stsemester").textContent = student.semester;
}
function getName(event) {
  event.preventDefault();
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let contact = document.getElementById("contact").value;
  let address = document.getElementById("address").value;
  let faculty = document.getElementById("faculty").value;
  let semester = document.getElementById("semester").value;

  const student = {
    name: name,
    email: email,
    contact: contact,
    address: address,
    faculty: faculty,
    semester: semester,
  };
  if (editindex >= 0) {
    studentsArray[editindex] = student;
    editindex = -1;
  } else {
    studentsArray.push(student);
  }

  localStorage.setItem("students", JSON.stringify(studentsArray));

  displaystudent();
}

