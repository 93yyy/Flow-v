const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const openCount = document.getElementById("openCount");
const clearDone = document.getElementById("clearDone");

let todos = JSON.parse(localStorage.getItem("iphoneTodos") || "[]");

function save() {
  localStorage.setItem("iphoneTodos", JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  todos.forEach((todo, index) => {
    const li = document.createElement("li");
    li.className = `todo ${todo.done ? "done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => {
      todos[index].done = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = todo.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.type = "button";
    del.textContent = "×";
    del.addEventListener("click", () => {
      todos.splice(index, 1);
      save();
      render();
    });

    li.append(checkbox, text, del);
    list.appendChild(li);
  });

  const open = todos.filter(todo => !todo.done).length;
  openCount.textContent = open === 1 ? "1 offen" : `${open} offen`;
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.unshift({
    text,
    done: false,
    createdAt: new Date().toISOString()
  });

  input.value = "";
  save();
  render();
});

clearDone.addEventListener("click", () => {
  todos = todos.filter(todo => !todo.done);
  save();
  render();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}

render();
