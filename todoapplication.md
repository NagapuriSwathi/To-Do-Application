# To Do Application using HTML, CSS and JavaScript

## Technology Used
- Hyper Text Markup Language (HTML) with the following elements
    - Input box to add todos or tasks.
    - Clickable Button to add todos or tasks to UI.
    - Area or section where todos or tasks are rendered dynamically with a button for removing the task.
- Cascasing Style Sheets (CSS) for styling.
- JavaScript (JS) to add and remove tasks dynamically.

### index.html

```html
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <meta name="description" content="To Do Application using HTML, CSS and JavaScript" />
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap" rel="stylesheet">
        <link rel="stylesheet" href="style.css" />
        <title>JavaScript Projects | To Do Application</title>
    </head>
    <body>
        <main>

            <h1 id="add-tasks-heading">Add Tasks</h1>

            <section id="to-do-application">

                <form action="">
                    <input type="text" name="add-tasks-input" id="add-tasks-input" class="add-tasks"/>

                    <button type="button" id="add-task-button" class="add-tasks">Add</button>
                </form>

                <div id="display-tasks">
                </div>
            </section>
        </main>

        <script src="./script.js"></script>
    </body>
    </html>
```

### style.css

```css
    *{
        margin:0;
        padding: 0;
        box-sizing: border-box;
    }

    :root{
        --brown-color-shade : #361616;
        --white-color : #FFFFFF;
    }

    html{
        font-size: 10px;
    }

    body{
        background-color: var(--brown-color-shade);
        font-family: "Inter", sans-serif;
    }


    main{
        background-color: var(--white-color);
        max-width:80%;
        margin-inline: auto;
        margin-block: 10rem;
        box-shadow: 0.1rem 0.1rem 0.5rem 0.2rem #FFFFFF53;
        border-radius: 0.2rem;
    }

    button{
        cursor: pointer;
    }

    #add-tasks-heading{
        font-size: 2rem;
        text-align: center;
        padding-block: 2rem;
        border-bottom: 2px solid var(--brown-color-shade);
        color: var(--brown-color-shade);
    }

    #to-do-application form{
        max-width: 80%;
        margin-inline: auto;
        padding-block: 4rem;
    }

    .add-tasks, .remove-task-button{
        outline: none;
        border: none;
        box-shadow: 0.1rem 0.1rem 0.5rem 0.2rem #00000029;
        padding: 1.2rem;
        font-size : 1.6rem;
        border-radius: 0.4rem;
    }

    #add-tasks-input{
        width: 75%;
        margin: 0;
    }

    #add-tasks-input:focus{
        border:2px solid var(--brown-color-shade);
    }

    #add-task-button{
        width: 20%;
        font-family: "Inter", sans-serif;
        background-color: var(--white-color);
        transition: background-color 0.2s ease-in-out,
                    color 0.2s ease-in-out;
    }

    #add-task-button:hover, .remove-task-button:hover{
        background-color:var(--brown-color-shade);
        color: var(--white-color);
    }

    #display-tasks h3{
        font-size: 2rem;
        width: 80%;
        margin-inline: auto;
    }

    .remove-task-button{
        margin: 0 0 3rem 3rem;
        padding: 0 1rem;
        font-size: 2rem;
        font-weight: 900;
        color: var(--brown-color-shade);
        background-color: var(--white-color);
    }


    @media (max-width : 600px) {
        html{
            font-size: 6px;
        }
    }
```

### script.js

```javascript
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
```