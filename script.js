// Main buttons
const addTaskBtn = document.querySelector(".addTask");


// Columns
const todoColumn = document.querySelector(".todo");
const processingColumn = document.querySelector(".processing");
const doneColumn = document.querySelector(".done");

// Headers
const todoHeader = document.querySelector(".todo .todoHeader");
const processingHeader = document.querySelector(".processing .todoHeader");
const doneHeader = document.querySelector(".done .todoHeader");

// Column titles
const todoTitle = document.querySelector(".todo .todoTitle");
const processingTitle = document.querySelector(".processing .todoTitle");
const doneTitle = document.querySelector(".done .todoTitle");

// Counts
const todoCount = document.querySelector(".todo .count");
const processingCount = document.querySelector(".processing .count");
const doneCount = document.querySelector(".done .count");

// "+" buttons
const todoAdd = document.querySelector(".todo .left");
const processingAdd = document.querySelector(".processing .left");
const doneAdd = document.querySelector(".done .left");

// Task containers (where you'll append tasks)
const todoTasks = document.querySelector(".todo .taskList");
const processingTasks = document.querySelector(".processing .taskList");
const doneTasks = document.querySelector(".done .taskList");

// Existing sample task (can be removed later)
const taskColumn = document.querySelector(".taskColumn");
const board = document.querySelector(".board");

// Task contents
const taskTitle = document.querySelector(".title");
const taskDescription = document.querySelector(".description");

// Task buttons
const deleteBtn = document.querySelector(".del");
console.log(`Delete button: ${deleteBtn}`)
const editBtn = document.querySelector(".edit");

// Pop up 
const popup = document.querySelector(".popup")
const popupTitle = document.querySelector(".popupTitle")
const popupDescription = document.querySelector(".popupDescription")
const cancelBtn = document.querySelector(".cancelBtn")
const saveBtn = document.querySelector(".saveBtn")


const task = [] 
let selectedStatus = "todo" // default status
let popupMode = "add" // default mode
let editingId = null;
let draggedId = null;


// on start 
if (localStorage.getItem("task")) {
    getFromLocalStorage()
    render(task)
    console.log(`task: ${task}`)
}




// add task button event listener
addTaskBtn.addEventListener("click", () => {
    popup.classList.toggle("hidden")
})

// pop up save btn event listener 
saveBtn.addEventListener("click", () => {
    if (popupMode === "add") {
        addTask(selectedStatus)
        popup.classList.toggle("hidden")
        popupTitle.value = ""
        popupDescription.value = ""
    } else if (popupMode === "edit") {
        const taskToEdit = task.find(t => t.id === editingId)
        if (taskToEdit) {
            taskToEdit.title = popupTitle.value
            taskToEdit.description = popupDescription.value
            saveToLocalStorage()
            render()
            popup.classList.toggle("hidden")

            popupTitle.value = ""
            popupDescription.value = ""
            popupMode = "add"
            editingId = null
        }
    }
})

// pop up close btn event listener 
cancelBtn.addEventListener("click", () => {
    popup.classList.toggle("hidden")
})

todoAdd.addEventListener("click", () => {
    selectedStatus = "todo";
    popup.classList.toggle("hidden")
})
processingAdd.addEventListener("click", () => {
    selectedStatus = "processing";
    popup.classList.toggle("hidden")
})
doneAdd.addEventListener("click", () => {
    selectedStatus = "done";
    popup.classList.toggle("hidden")
})






todoColumn.addEventListener("dragover", handleDragOver);
processingColumn.addEventListener("dragover", handleDragOver);
doneColumn.addEventListener("dragover", handleDragOver);







todoColumn.addEventListener("drop", dropped);
processingColumn.addEventListener("drop", dropped);
doneColumn.addEventListener("drop", dropped);


function dropped(e) {
    console.log("DROP");
    const droppedTask = task.find(t => t.id === draggedId);

    if (droppedTask) {
        // Handle the dropped task logic here
        droppedTask.status = e.currentTarget.classList[0]; // Update the status based on the drop target
        saveToLocalStorage();
        render();
        updateCount();
    }
}




function removeAllHover() {
    console.log("Drag finished");
    todoColumn.classList.remove("dragover");
    processingColumn.classList.remove("dragover");
    doneColumn.classList.remove("dragover");
}



function handleDragOver(e) {
    e.preventDefault(); // Necessary to allow dropping  
    const taskToBeDragged = task.find(t => t.id === draggedId);
    if (taskToBeDragged.status !== e.currentTarget.classList[0]) {
        todoColumn.classList.remove("dragover");
        processingColumn.classList.remove("dragover");
        doneColumn.classList.remove("dragover");

        e.currentTarget.classList.add("dragover");
    }
}






board.addEventListener("click", (e) => {
    if (e.target.classList.contains("del")) {
        const id = Number(e.target.dataset.id)
        const index = task.findIndex(t => t.id == id)
        if (index !== -1) {
            task.splice(index, 1);
            saveToLocalStorage();
            render();
            updateCount();
        }
    }

    if (e.target.classList.contains("edit")) {
        const id = Number(e.target.dataset.id)
        const taskToEdit = task.find(t => t.id === id)
        if (taskToEdit) {
            popupMode = "edit";
            editingId = id;

            popupTitle.value = taskToEdit.title
            popupDescription.value = taskToEdit.description
            popup.classList.toggle("hidden")
        }
    }
});

// add initial todo func
function addTask(status = "todo") {
    const title = popupTitle.value
    const description = popupDescription.value 
    const id = Date.now()
    task.push({
        id: id,
        status: status,
        title: title,
        description: description
    })
    console.log(task)
    addToTodo(title, description, status, id)
    saveToLocalStorage()
    updateCount()
}


// add to the todo
function addToTodo(title, description, status, id) {
    const taskColumn = document.createElement("div")
    taskColumn.classList = "taskColumn"
    taskColumn.draggable = true;
    taskColumn.dataset.id = id

    // drag compos 
    // Drag and drop event listeners
    taskColumn.addEventListener("dragstart", (e) => {
        draggedId = Number(e.target.dataset.id);

        console.log(draggedId);
    });
    taskColumn.addEventListener("dragend", removeAllHover);

    const top = document.createElement("div")
    top.classList = "top"

    const titleEl = document.createElement("h3")
    titleEl.classList = "title"
    titleEl.textContent = title;

    const middle = document.createElement("div")
    middle.classList = "taskMiddle"

    const descriptionEl = document.createElement("p");
    descriptionEl.className = "description";
    descriptionEl.textContent = description;

    const bottom = document.createElement("div");
    bottom.className = "taskBottom";

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "del";
    deleteBtn.textContent = "Delete";
    deleteBtn.dataset.id = id

    const editBtn = document.createElement("button");
    editBtn.className = "edit";
    editBtn.textContent = "Edit";
    editBtn.dataset.id = id

    top.appendChild(titleEl);
    middle.appendChild(descriptionEl);
    bottom.append(deleteBtn, editBtn);
    taskColumn.append(top, middle, bottom);
    if (status === "todo") {
        todoTasks.appendChild(taskColumn);
    } else if (status === "processing") {
        processingTasks.appendChild(taskColumn);
    } else {
        doneTasks.appendChild(taskColumn);
    }
}



// savw to local storage
function saveToLocalStorage() {
    localStorage.setItem(
        "task",
        JSON.stringify(task)
    )
}

// get from local storage 
function getFromLocalStorage() {
    const data = localStorage.getItem("task");

    if (data) {
        task.push(...JSON.parse(data)) 
        console.log(task);
    }
}

// render from array
function render() {
    todoTasks.innerHTML = "";
    processingTasks.innerHTML = "";
    doneTasks.innerHTML = "";
    task.forEach(t => {
        addToTodo(t.title, t.description, t.status, t.id)
        updateCount()
    })
}


function updateCount() {
    const todo = task.filter(t => t.status === "todo").length
    const processing = task.filter(t => t.status === "processing").length
    const done = task.filter(t => t.status === "done").length

    todoCount.textContent = todo
    processingCount.textContent = processing
    doneCount.textContent = done
}