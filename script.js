function addTask() {
    let input = document.getElementById("taskInput");
    let task = input.value;

    if(task === "") return;

    let li = document.createElement("li");
    li.innerHTML = `
        ${task}
        <button onclick="removeTask(this)">❌</button>
    `;

    document.getElementById("taskList").appendChild(li);
    input.value = "";
}

function removeTask(btn) {
    btn.parentElement.remove();
}

function showCountdown() {
    let examDate = new Date(document.getElementById("examDate").value);
    let today = new Date();

    let diff = examDate - today;
    let days = Math.ceil(diff / (1000 * 60 * 60 * 24));

    document.getElementById("countdown").innerText =
        days > 0 ? days + " days left 📅" : "Exam day reached!";
}