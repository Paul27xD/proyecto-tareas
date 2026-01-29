const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");

//Traer tareas guardadas o iniciar vacio
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//Guardar en LocalStorage
function saveTasks (){
    localStorage.setItem("tasks",JSON.stringify(tasks));
}

//Dibujar tareas en pantalla
function renderTasks(){
    list.innerHTML="";

tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if(task.completed){
        li.classList.add("completed");
    }

    //Marcar como completada
    li.addEventListener("click",() => {
        tasks[index].completed = !tasks[index].completed;
        saveTasks();
        renderTasks();
    });
    
    //Boton eliminar
    const btn = document.createElement("button");
    btn.textContent = "❌";

    btn.addEventListener("click",(e) => {
        e.stopPropagation();
        tasks.splice(index, 1);
        saveTasks();
        renderTasks();
    });
    
    li.appendChild(btn);
    list.appendChild(li);
    });
    }

    //Evento al enviar al formulario
    form.addEventListener("submit",(e) => {
        e.preventDefault();

        tasks.push({
            text: input.value,
            completed: false
        });

        input.value ="";
        saveTasks();
        renderTasks();
    });

    //Render Inicial
    renderTasks();
