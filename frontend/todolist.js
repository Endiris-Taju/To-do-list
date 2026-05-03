
let todoList;

try {
  todoList = JSON.parse(localStorage.getItem('todoList')) || [];
} catch {
  todoList = [];
}

if (todoList.length === 0) {
todoList = [
  { name:'make dinner', dueDate:'2024-11-30', startTime:'17:00', endTime:'18:00' },
  { name:'wash dishes', dueDate:'2024-11-30', startTime:'19:00', endTime:'19:30' }
];
}

renderTodoList();

function formatTime(time24) {
  if (!time24) return "";   // prevents crash

  const [hour, minute] = time24.split(':');
  const h = Number(hour);
  const ampm = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 || 12;
  return `${hour12}:${minute} ${ampm}`;
}

function formatDate(dateStr) {
  const options = { year:'numeric', month:'short', day:'numeric' };
  return new Date(dateStr).toLocaleDateString(undefined, options);
}

function renderTodoList(){
  let todoListHTML = '';

 todoList.sort((a,b)=>{
 const dateA = new Date(`${a.dueDate}T${a.startTime}`);
const dateB = new Date(`${b.dueDate}T${b.startTime}`);
});

  for (let i = 0; i < todoList.length; i++){
    const { name, dueDate, startTime, endTime } = todoList[i];

  const todayTag = isToday(dueDate) ? '<span class="today-task">TODAY</span>' : "";

todoListHTML += `
  <div class="todo-row">

    <div class="task-name">
      <b>${name}</b> ${todayTag}
    </div>

    <div class="task-date">
      ${formatDate(dueDate)}
    </div>

    <div class="start-time">
      ${formatTime(startTime)}
    </div>

    <div class="end-time">
      ${formatTime(endTime)}
    </div>

    <button class="delete-button" data-index="${i}">Delete</button>

  </div>
  <hr>
`;
  }

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;

  document.querySelectorAll('.delete-button').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.dataset.index;
      todoList.splice(index, 1);
      saveToStorage();
      renderTodoList();
    });
  });
}
   document.querySelector('.js-add-button').addEventListener('click',()=>{
    addTodo();
   }) 
function timeToMinutes(time){
  const [h,m] = time.split(':').map(Number);
  return h * 60 + m;
}

function hasTimeConflict(newTask){
  const newStart = timeToMinutes(newTask.startTime);
  const newEnd   = timeToMinutes(newTask.endTime);

  for (let task of todoList){
    if (task.dueDate !== newTask.dueDate) continue; // only same day

    const existingStart = timeToMinutes(task.startTime);
    const existingEnd   = timeToMinutes(task.endTime);

    const overlap = newStart < existingEnd && newEnd > existingStart;
    if (overlap) return true;
  }

  return false;
}

function addTodo(){
  const nameInput = document.querySelector('.js-name-input');
  const dateInput = document.querySelector('.js-due-date-input');
  const startInput = document.querySelector('.js-start-time-input');
  const endInput = document.querySelector('.js-end-time-input');

  const name = nameInput.value.trim();
  const dueDate = dateInput.value;
  const startTime = startInput.value;
  const endTime = endInput.value;

  if (!name || !dueDate || !startTime || !endTime) {
    alert("Please fill all fields");
    return;
  }

  if (startTime >= endTime) {
    alert("End time must be after start time");
    return;
  }

  const newTask = { name, dueDate, startTime, endTime };

  
  if (hasTimeConflict(newTask)) {
    alert("Time overlaps with another task on this day ❌");
    return;
  }

  todoList.push(newTask);

  nameInput.value = '';
  dateInput.value = '';
  startInput.value = '';
  endInput.value = '';

  saveToStorage();
  renderTodoList();
}
function saveToStorage(){
    localStorage.setItem('todoList', JSON.stringify(todoList));
}
function scheduleMidnightRefresh(){
  const now = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(now.getDate() + 1);
  tomorrow.setHours(0,0,0,0);

  const timeUntilMidnight = tomorrow - now;

  setTimeout(() => {
    renderTodoList();
    scheduleMidnightRefresh(); // keep it repeating daily
  }, timeUntilMidnight);
}

 scheduleMidnightRefresh();

function isToday(dateStr){
  const today = new Date();
  const localDate = today.getFullYear() + "-" +
    String(today.getMonth()+1).padStart(2,'0') + "-" +
    String(today.getDate()).padStart(2,'0');

  return localDate === dateStr;
}