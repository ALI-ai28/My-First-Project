
// Get saved students from browser storage
let students = JSON.parse(localStorage.getItem("students")) || [];

// Login Function
function login() {
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "admin" && password === "1234") {
        document.getElementById("loginScreen").style.display = "none";
        document.getElementById("dashboard").style.display = "block";
        document.getElementById("loginError").innerText = "";
        displayStudents();
    } else {
        document.getElementById("loginError").innerText =
            "Invalid Username or Password!";
    }
}

// Logout Function
function logout() {
    document.getElementById("dashboard").style.display = "none";
    document.getElementById("loginScreen").style.display = "flex";
}

// Save Student Function
function saveStudent() {
    let name = document.getElementById("name").value.trim();
    let roll = document.getElementById("roll").value.trim();
    let email = document.getElementById("email").value.trim();
    let department = document.getElementById("department").value.trim();

    let editIndex = document.getElementById("editIndex").value;

    if (!name || !roll || !email || !department) {
        alert("Please fill all fields!");
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Please enter a valid email!");
        return;
    }

    if (editIndex === "") {
        let duplicate = students.some(s => s.roll === roll);

        if (duplicate) {
            alert("This Roll Number already exists!");
            return;
        }

        students.push({
            name,
            roll,
            email,
            department
        });

        alert("Student Added Successfully!");
    } else {
        let duplicate = students.some((s, i) =>
            s.roll === roll && i !== Number(editIndex)
        );

        if (duplicate) {
            alert("This Roll Number already exists!");
            return;
        }

        students[Number(editIndex)] = {
            name,
            roll,
            email,
            department
        };

        alert("Student Updated Successfully!");
    }

    localStorage.setItem("students", JSON.stringify(students));

    clearForm();
    displayStudents();
}

// Display Students
function displayStudents() {
    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    students.forEach((student, index) => {
        if (
            student.name.toLowerCase().includes(search) ||
            student.roll.toLowerCase().includes(search)
        ) {
            list.innerHTML += `
                <tr>
                    <td>${student.name}</td>
                    <td>${student.roll}</td>
                    <td>${student.email}</td>
                    <td>${student.department}</td>
                    <td>
                        <button class="edit"
                            onclick="editStudent(${index})">
                            Edit
                        </button>

                        <button class="delete"
                            onclick="deleteStudent(${index})">
                            Delete
                        </button>
                    </td>
                </tr>
            `;
        }
    });

    document.getElementById("totalStudents").innerText =
        students.length;
}

// Edit Student
function editStudent(index) {
    let student = students[index];

    document.getElementById("name").value = student.name;
    document.getElementById("roll").value = student.roll;
    document.getElementById("email").value = student.email;
    document.getElementById("department").value = student.department;

    document.getElementById("editIndex").value = index;

    document.getElementById("formTitle").innerText = "Update Student";
    document.getElementById("saveBtn").innerText = "Update Student";

    window.scrollTo(0, 0);
}

// Delete Student
function deleteStudent(index) {
    if (confirm("Are you sure you want to delete this student?")) {
        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        displayStudents();

        alert("Student Deleted Successfully!");
    }
}

// Clear Form
function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("roll").value = "";
    document.getElementById("email").value = "";
    document.getElementById("department").value = "";

    document.getElementById("editIndex").value = "";
    document.getElementById("formTitle").innerText = "Add New Student";
    document.getElementById("saveBtn").innerText = "Add Student";
}
