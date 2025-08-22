const addTaskInputElement = document.getElementById("add-tasks-input")
const addTaskButtonElement = document.getElementById("add-task-button");
const displayTasksElement = document.getElementById("display-tasks");

let task;

addTaskInputElement.addEventListener("input", (event) => {
    task = event.target.value;
});

addTaskButtonElement.addEventListener("click", (event) => {

    if(task){
        const documentFragment = document.createDocumentFragment();

        let displayTaskElement = document.createElement("h3");
        displayTaskElement.innerHTML = `&#128204; &nbsp;&nbsp; ${task}`;
        addTaskInputElement.value = "";

        let removeTaskButtonElement = document.createElement("button");
        removeTaskButtonElement.setAttribute("class", "remove-task-button");
        removeTaskButtonElement.innerHTML = "&times;";

        removeTaskButtonElement.addEventListener("click", () => {
            displayTaskElement.remove();
        });

        displayTaskElement.appendChild(removeTaskButtonElement);

        documentFragment.appendChild(displayTaskElement);

        displayTasksElement.appendChild(documentFragment);
    }
    else{
        window.alert("Please add todo or task");
    }
   
});

