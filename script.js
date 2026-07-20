function addStudent() {
    let name = document.getElementById("studentName").value.trim();

    if (name !== "") {
        let li = document.createElement("li");
        li.innerHTML = name + ' <button onclick="this.parentElement.remove(); updateCount();">Delete</button>';
        document.getElementById("studentList").appendChild(li);
        document.getElementById("studentName").value = "";
        updateCount();
        filterStudents();
    }
}

function updateCount() {
    document.getElementById("count").innerText = document.getElementById("studentList").children.length;
}

function filterStudents() {
    let searchText = document.getElementById("searchBox").value.toLowerCase();
    let students = document.getElementById("studentList").children;

    for (let student of students) {
        let name = student.textContent.toLowerCase();
        student.style.display = name.includes(searchText) ? "list-item" : "none";
    }
}

window.onload = function () {
    document.getElementById("searchBox").addEventListener("input", filterStudents);
    updateCount();
};