let TaskData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector("#progress");
const done = document.querySelector('#done');
let columns = [todo, progress, done];
let dragElement = null;


function Addtask(title, desc, column) {
    const div = document.createElement('div');
    div.classList.add('task');
    div.setAttribute("draggable", "true")
    div.innerHTML = `
    <h2>${title}</h2>
    <p>${desc}</p>
        <button class="deleteBtn">Delete</button>
    `
    column.appendChild(div);

    div.addEventListener("drag", (e) => {
        dragElement = div;
    })
    const deleteBtn = div.querySelector("button")
    deleteBtn.addEventListener("click",function(){
        div.remove();
        updateTaskCount();
    })
   

    return div;

}

function updateTaskCount() {
    columns.forEach(col => {
        const tasks = col.querySelectorAll('.task');
        const count = col.querySelector('.right');
        // yaha jo task humne de rkha co array nhi hote hain array.from se usse hum array mai convert krenge 
        TaskData[col.id] = Array.from(tasks).map(t => {
            return {
                title: t.querySelector('h2').innerText,
                desc: t.querySelector('p').innerText
            }

        })
        localStorage.setItem('tasks', JSON.stringify(TaskData))
        count.textContent = tasks.length;
    })
}

if (localStorage.getItem('tasks')) {

    const data = JSON.parse(localStorage.getItem('tasks'));

    for (const col in data) {
        const column = document.querySelector(`#${col}`);
        data[col].forEach(tasks => {
            Addtask(tasks.title, tasks.desc, column)

        })
    }
    updateTaskCount();
}




//  drag  krenge 

const tasks = document.querySelectorAll('.task')

tasks.forEach(task => {
    task.addEventListener("drag", (e) => {
        dragElement = task;
    })
})

function addDragEventsonColumn(column) {
    column.addEventListener('dragenter', (e) => {
        e.preventDefault();
        column.classList.add('hover-over')
    })
    column.addEventListener('dragleave', (e) => {
        e.preventDefault();
        column.classList.remove('hover-over')
    })
    //  element bta rhe h jahan par ye drop ho ske 
    column.addEventListener('dragover', (e) => {
        e.preventDefault();

    })


    column.addEventListener('drop', (e) => {
        e.preventDefault();

        column.appendChild(dragElement);
        column.classList.remove('hover-over')

        columns.forEach(col => {
            const tasks = col.querySelectorAll('.task');
            const count = col.querySelector('.right');
            count.textContent = tasks.length;
        })

        updateTaskCount();




    })

}

addDragEventsonColumn(todo);
addDragEventsonColumn(progress);
addDragEventsonColumn(done);

//  toggle modal button

const toggleModalButton = document.querySelector('#toggle-modal');
const modalbg = document.querySelector('.modal .bg');
const modal = document.querySelector('.modal');
const addtaskbutton = document.querySelector("#add-new-task");

toggleModalButton.addEventListener('click', () => {
    modal.classList.toggle("active")
})

modalbg.addEventListener('click', () => {
    modal.classList.remove('active')
})

addtaskbutton.addEventListener('click', () => {
    const taskTitle = document.querySelector('#task-title-input').value;
    const taskdesc = document.querySelector('#task-description').value;
    Addtask(taskTitle, taskdesc, todo)
    updateTaskCount();
    modal.classList.remove('active');
    document.querySelector('#task-title-input').value=""
    document.querySelector('#task-description').value=""

})




