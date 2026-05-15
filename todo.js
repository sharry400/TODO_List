let a = document.getElementById('add-btn')
let b = document.getElementById('task-input')
let c = document.getElementById('todo-list')
a.addEventListener('click',()=>{
    const text = b.value;
    if(text === "")
        return null
    createTaskElement(text, false)
})
function createTaskElement(tasktext,iscompleted)
{
    const li = document.createElement('li')
    li.classList.add('task-item')
    li.innerHTML = `
    <span class="task-text">${tasktext}</span>
                <div class="actions">
                    <button class="complete-btn" title="Mark Complete">✔️</button>
                    <button class="delete-btn" title="Delete Task">🗑️</button>
                </div>
    `
    let d = li.querySelector('.delete-btn')
    d.addEventListener('click',()=>{
        li.remove()
    })
    let e = li.querySelector('.complete-btn')
    e.addEventListener('click',()=>{
        let spanElement = li.querySelector('.task-text');
        spanElement.classList.toggle('completed');   
    })
    c.appendChild(li)
}
function saveData() {
    let tasksArray = [];
    let allTasks = document.querySelectorAll('.task-item');
    
    allTasks.forEach(task => {
        let text = task.querySelector('.task-text').innerText;
        let isCompleted = task.querySelector('.task-text').classList.contains('completed');
        
        tasksArray.push({
            taskText: text,
            completed: isCompleted
        });
    });
    
    localStorage.setItem('myTasks', JSON.stringify(tasksArray));
}

function loadData() {
    let savedData = localStorage.getItem('myTasks');
    if (savedData) {
        let parsedTasks = JSON.parse(savedData);
        parsedTasks.forEach(item => {
            createTaskElement(item.taskText, item.completed);
        });
    }
}
loadData();
