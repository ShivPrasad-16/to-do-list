const inputBox = document.getElementById("todo-input");
const listContainer = document.getElementById("todo-list");
const addBtn = document.getElementById("add-btn");
const clearBtn = document.getElementById("clear-btn");
const pendingTasks = document.getElementById("pending-tasks");

// Event Listener for Adding Task
addBtn.addEventListener("click", addTask);

inputBox.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        
        // Add Delete Button 'x'
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }
    inputBox.value = "";
    saveData();
    updateCount();
}

// Event Listener for Checking and Deleting Tasks
listContainer.addEventListener("click", function (e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
        saveData();
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
        saveData();
        updateCount();
    }
}, false);

// Clear All Tasks
clearBtn.addEventListener("click", () => {
    listContainer.innerHTML = "";
    saveData();
    updateCount();
});

// Save to Local Storage
function saveData() {
    localStorage.setItem("data", listContainer.innerHTML);
}

// Load from Local Storage
function showTask() {
    listContainer.innerHTML = localStorage.getItem("data") || "";
    // Re-attach listeners is handled by delegation on container, so just HTML restore is fine.
    // However, event listeners on specific elements (like spans created inside innerHTML) 
    // actually work fine because we use delegation on listContainer!
    updateCount();
}

function updateCount() {
    const totalTasks = listContainer.querySelectorAll("li").length;
    // We can also count specific pending ones if we want
    const completedTasks = listContainer.querySelectorAll("li.checked").length;
    const pending = totalTasks - completedTasks;
    pendingTasks.textContent = `You have ${pending} pending tasks`;
}

// Initialize
showTask();
