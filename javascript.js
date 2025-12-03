let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

document.getElementById("add-btn").addEventListener("click", addTask);
document.getElementById("clear-done").addEventListener("click", clearDone);

document.querySelectorAll(".filters button").forEach(b => {
    b.addEventListener("click", () => {
        document.querySelector(".filters .active").classList.remove("active");
        b.classList.add("active");
        filter = b.getAttribute("data-filter");
        showTasks();
    });
});

function addTask() {
    const input = document.getElementById("task-input");
    const txt = input.value.trim();

    if (txt !== "") {
        tasks.push({ text: txt, done: false });
        input.value = "";
        save();
        showTasks();
    }
}

function toggleTask(i) {
    tasks[i].done = !tasks[i].done;
    save();
    showTasks();
}

function editTask(i) {
    const newTxt = prompt("Editar tarefa:", tasks[i].text);
    if (newTxt && newTxt.trim() !== "") {
        tasks[i].text = newTxt.trim();
        save();
        showTasks();
    }
}

function deleteTask(i) {
    tasks.splice(i, 1);
    save();
    showTasks();
}

function clearDone() {
    tasks = tasks.filter(t => !t.done);
    save();
    showTasks();
}

function showTasks() {
    const list = document.getElementById("task-list");
    list.innerHTML = "";

    const visible = tasks.filter(t =>
        filter === "pending" ? !t.done :
        filter === "done" ? t.done : true
    );

    visible.forEach((task, i) => {
        const li = document.createElement("li");
        li.className = task.done ? "done" : "";

        li.innerHTML = `
            <input type="checkbox" ${task.done ? "checked" : ""} onchange="toggleTask(${i})">
            <span class="task-text">${task.text}</span>
            <div class="task-actions">
                <button onclick="editTask(${i})">Editar</button>
                <button onclick="deleteTask(${i})">Excluir</button>
            </div>
        `;

        list.appendChild(li);
    });

    countPending();
}

function countPending() {
    const qtd = tasks.filter(t => !t.done).length;
    document.getElementById("pending-count").textContent = `${qtd} pendentes`;
}

function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

showTasks();