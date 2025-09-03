document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    addTaskBtn.addEventListener('click', addTask);
    taskInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTask();
        }
    });

    function addTask() {
        const taskText = taskInput.value.trim();
        if (taskText === '') return;

        const taskItem = document.createElement('li');
        taskItem.classList.add('task-item');
        taskItem.innerHTML = `
            <input type="checkbox" class="complete-checkbox">
            <span class="task-text">${taskText}</span>
            <div class="task-actions">
                <input type="datetime-local" class="task-datetime">
                <button class="edit-btn">✏️</button>
                <button class="delete-btn">❌</button>
            </div>
        `;

        taskList.appendChild(taskItem);
        taskInput.value = '';

        // Add event listeners to the new task item
        const completeCheckbox = taskItem.querySelector('.complete-checkbox');
        const editBtn = taskItem.querySelector('.edit-btn');
        const deleteBtn = taskItem.querySelector('.delete-btn');
        const taskSpan = taskItem.querySelector('.task-text');

        completeCheckbox.addEventListener('change', () => {
            taskSpan.classList.toggle('completed');
        });

        editBtn.addEventListener('click', () => {
            const currentText = taskSpan.textContent;
            const newText = prompt('Edit task:', currentText);
            if (newText !== null && newText.trim() !== '') {
                taskSpan.textContent = newText.trim();
            }
        });

        deleteBtn.addEventListener('click', () => {
            if (confirm('Are you sure you want to delete this task?')) {
                taskList.removeChild(taskItem);
            }
        });
    }
});