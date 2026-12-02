var toDoItemList = []
var filterItems = []

readLocalStorageData()
rendertaskList()

function readLocalStorageData() {
    const localData = localStorage.getItem("todoList")

    if (localData != null) {
        const jsonStingToOriginalFormat = JSON.parse(localData)
        toDoItemList = jsonStingToOriginalFormat
        filterItems = [...toDoItemList]
    }

    hideShowNorRecordSection()
}
function hideShowNorRecordSection() {
    const hasTasks = toDoItemList.length > 0
    const searchText = document.getElementById("searchInput").value

    // document.getElementById("createTask").style.display = hasTasks ? "none" : "block"
    // document.getElementById("noSearchfound").style.display =
    //     hasTasks && searchText.length >= 3 && filterItems.length === 0 ? "block" : "none"
    if (hasTasks) {
        document.getElementById("createTask").style.display = "none";
    } else {
        document.getElementById("createTask").style.display = "block";
    }

    if (hasTasks && searchText.length >= 3 && filterItems.length === 0) {
        document.getElementById("noSearchfound").style.display = "block";
    } else {
        document.getElementById("noSearchfound").style.display = "none";
    }
}

function rendertaskList() {
    // debugger

    document.getElementById("task-list").innerHTML = ""
    for (let index = 0; index < filterItems.length; index++) {

        const taskName = filterItems[index]

        const taskLi = document.createElement("li")
        taskLi.className = "list-group-item";

        const taskSpan = document.createElement("span")
        taskSpan.className = "task-text";

        taskSpan.innerText = taskName
        taskLi.append(taskSpan)

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.innerText = "Remove"
        taskLi.append(deleteBtn)

        // ----approch 1
        //  deleteBtn.addEventListener("click", () => removeTask(index))
        // ----Approch 2
        deleteBtn.addEventListener("click", removeTask)
        //addining event on dynamically created element and calling method

        document.getElementById("task-list").append(taskLi)
    }

}

function removeTask() {
    // debugger
    // toDoItemList.splice(taskIndex,1)
    // rendertaskList() 

    const selectedTaskToRemove = this.parentElement.children[0].innerText.trim()
    const taskIndex = toDoItemList.findIndex(m => m.trim() == selectedTaskToRemove)
    toDoItemList.splice(taskIndex, 1)

    // const selectedTaskToRemove = this.parentElement.children[0].innerText.trim()
    // const taskIndex = toDoItemList.findIndex(m => m.trim() == selectedTaskToRemove)
    // toDoItemList.splice(taskIndex, 1)
    // const parentLi = this.parentElement;
    // document.getElementById("task-list").removeChild(parentLi)

    if (toDoItemList.length == 0) {
        localStorage.removeItem("todoList")
    } else {
        localStorage.setItem("todoList", JSON.stringify(toDoItemList))
    }

    updateFilteredTasks()
    rendertaskList()
    hideShowNorRecordSection()

}

function updateFilteredTasks() {
    const searchText = document.getElementById("searchInput").value
    if (searchText.length >= 3) {
        filterItems = toDoItemList.filter(task => task.toLowerCase().includes(searchText.toLowerCase()));
    } else {
        filterItems = [...toDoItemList];
    }
}

function onAddTask() {
    console.log("Add button clicked");
    let taskName = document.getElementById("taskInput").value

    // debugger

    if (taskName != "") {
        const isTaskPresent = toDoItemList.includes(taskName)
        if (isTaskPresent == true) {
            alert('task already exist')
        } else {
            toDoItemList.unshift(taskName)

            let stringArray = JSON.stringify(toDoItemList)
            localStorage.setItem('todoList', stringArray)

            updateFilteredTasks()
            document.getElementById("taskInput").value = ""
            rendertaskList()
            hideShowNorRecordSection()
        }
    } else {
        alert("Provide task name")
    }

}

function onFilter() {
    // debugger
    updateFilteredTasks()
    rendertaskList()
    hideShowNorRecordSection()
}