
const item = localStorage.getItem("selectedstudent");
const student = JSON.parse(item);
console.log(item);
  document.getElementById("stname").textContent=student.name;
  document.getElementById("stemail").textContent=student.email;
  document.getElementById("stcontact").textContent=student.contact;
  document.getElementById("stfaculty").textContent=student.faculty;
  document.getElementById("stsemestar").textContent=student.semester;