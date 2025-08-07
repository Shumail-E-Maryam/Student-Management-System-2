let students = [];

function addStudent() {
  const id = document.getElementById('studentId').value.trim();
  const name = document.getElementById('studentName').value.trim();
  const age = document.getElementById('studentAge').value.trim();
  const course = document.getElementById('studentCourse').value.trim();

  if (!id || !name || !age || !course) {
    alert("Please fill in all fields.");
    return;
  }

  students.push({ id: parseInt(id), name, age: parseInt(age), course });
  displayStudents();
  clearInputs();
  alert("Student added successfully!");
}

function displayStudents() {
  students.sort((a, b) => a.id - b.id);
  const tableBody = document.getElementById('studentTableBody');
  tableBody.innerHTML = '';
  students.forEach(s => {
    tableBody.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.age}</td>
        <td>${s.course}</td>
      </tr>`;
  });
}

function searchStudent() {
  const id = parseInt(document.getElementById('searchId').value);
  const student = students.find(s => s.id === id);
  document.getElementById('searchResult').textContent = student
    ? `Found: ${student.name}, Age: ${student.age}, Course: ${student.course}`
    : "Student not found!";
}

function deleteStudent() {
  const id = parseInt(document.getElementById('deleteId').value);
  const index = students.findIndex(s => s.id === id);
  if (index !== -1) {
    students.splice(index, 1);
    displayStudents();
    alert("Student deleted successfully!");
  } else {
    alert("Student not found!");
  }
}

function clearInputs() {
  document.getElementById('studentId').value = '';
  document.getElementById('studentName').value = '';
  document.getElementById('studentAge').value = '';
  document.getElementById('studentCourse').value = '';
}
