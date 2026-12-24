
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task === "") {
        alert("Please enter a task");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = task;

    span.onclick = function() {
        span.classList.toggle("done");
    };

    let btn = document.createElement("button");
    btn.innerText = "Delete";
    btn.className = "delete";

    btn.onclick = function() {
        li.remove();
        updateCount();
    };

    li.appendChild(span);
    li.appendChild(btn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCount();
}

function updateCount() {
    let tasks = document.querySelectorAll("#taskList li");
    document.getElementById("count").innerText =
        "My Tasks (" + tasks.length + ")";
}
