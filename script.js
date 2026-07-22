let todoArray = [];

// Agar pehle se data hai to load kar lo
let data = localStorage.getItem("todos");

if (data != null) {
    todoArray = JSON.parse(data);
}

showTodo();

function addTodo() {

    let input = document.getElementById("taskInput");
    let task = input.value;

    if (task == "") {
        alert("Please Enter Task");
        return;
    }

    let obj = {
        name: task,
        completed: false
    };

    todoArray.push(obj);

    localStorage.setItem("todos", JSON.stringify(todoArray));

    input.value = "";

    showTodo();
}

function showTodo() {

    let list = document.getElementById("todoList");

    list.innerHTML = "";

    for (let i = 0; i < todoArray.length; i++) {

        let line = "";

        if (todoArray[i].completed == true) {
            line = "<li><input type='checkbox' checked onclick='completeTask(" + i + ")'> <span style='text-decoration:line-through'>" + todoArray[i].name + "</span> ";
        }
        else {
            line = "<li><input type='checkbox' onclick='completeTask(" + i + ")'> " + todoArray[i].name + " ";
        }

        line += "<button onclick='editTask(" + i + ")'>Edit</button> ";

        line += "<button onclick='deleteTask(" + i + ")'>Delete</button></li>";

        list.innerHTML += line;

    }

}

function deleteTask(index) {

    todoArray.splice(index, 1);

    localStorage.setItem("todos", JSON.stringify(todoArray));

    showTodo();

}

function editTask(index) {

    let newTask = prompt("Edit Task", todoArray[index].name);

    if (newTask != null && newTask != "") {

        todoArray[index].name = newTask;

        localStorage.setItem("todos", JSON.stringify(todoArray));

        showTodo();

    }

}

function completeTask(index) {

    if (todoArray[index].completed == false) {
        todoArray[index].completed = true;
    }
    else {
        todoArray[index].completed = false;
    }

    localStorage.setItem("todos", JSON.stringify(todoArray));

    showTodo();

}