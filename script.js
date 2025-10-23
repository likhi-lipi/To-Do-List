function addTask() {
  const taskText = document.getElementById("taskInput").value;
  if (taskText === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span onclick="toggleDone(this)">${taskText}</span>
    <button onclick="deleteTask(this)">❌</button>
  `;
  document.getElementById("taskList").appendChild(li);
  document.getElementById("taskInput").value = "";
}

function toggleDone(span) {
  span.classList.toggle("completed");
}

function deleteTask(button) {
  button.parentElement.remove();
}
