// Global variables
let tasks = [];
let currentFilter = 'all';

// Load tasks from LocalStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    renderTasks();
    updateCounters();
});

// Load tasks from LocalStorage
function loadTasks() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
        tasks = JSON.parse(storedTasks);
    }
}

// Save tasks to LocalStorage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Add a new task
document.getElementById('add-btn').addEventListener('click', () => {
    const input = document.getElementById('task-input');
    const title = input.value.trim();
    
    if (!title) {
        alert('Task title cannot be empty!');
        return;
    }
    
    const newTask = {
        id: Date.now(),
        title,
        createdAt: new Date().toLocaleString(),
        status: 'Pending'
    };
    
    tasks.push(newTask);
    saveTasks();
    input.value = '';
    renderTasks();
    updateCounters();
});

// Render tasks based on current filter
function renderTasks() {
    const taskList = document.getElementById('task-list');
    taskList.innerHTML = '';
    
    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'all') return true;
        return task.status.toLowerCase() === currentFilter;
    });
    
    filteredTasks.forEach(task => {
        const taskCard = document.createElement('div');
        taskCard.className = 'task-card';
        taskCard.innerHTML = `
            <input type="checkbox" class="task-checkbox" ${task.status === 'Completed' ? 'checked' : ''} data-id="${task.id}">
            <div class="task-details">
                <h3 class="task-title ${task.status === 'Completed' ? 'completed' : ''}">${task.title}</h3>
                <p class="task-meta">Created: ${task.createdAt}</p>
                <p class="task-status ${task.status.toLowerCase()}">${task.status}</p>
            </div>
            <button class="delete-btn" data-id="${task.id}">Delete</button>
        `;
        taskList.appendChild(taskCard);
    });
    
    // Add event listeners for checkboxes and delete buttons
    document.querySelectorAll('.task-checkbox').forEach(checkbox => {
        checkbox.addEventListener('change', toggleTaskStatus);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', deleteTask);
    });
}

// Toggle task status
function toggleTaskStatus(e) {
    const id = parseInt(e.target.dataset.id);
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.status = task.status === 'Pending' ? 'Completed' : 'Pending';
        saveTasks();
        renderTasks();
        updateCounters();
    }
}

// Delete a task with animation
function deleteTask(e) {
    const id = parseInt(e.target.dataset.id);
    const taskCard = e.target.closest('.task-card');
    
    // Add removing class for animation
    taskCard.classList.add('removing');
    
    // Remove after animation
    setTimeout(() => {
        tasks = tasks.filter(t => t.id !== id);
        saveTasks();
        renderTasks();
        updateCounters();
    }, 500);
}

// Update counters
function updateCounters() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const pending = total - completed;
    
    document.getElementById('total-count').textContent = `Total: ${total}`;
    document.getElementById('completed-count').textContent = `Completed: ${completed}`;
    document.getElementById('pending-count').textContent = `Pending: ${pending}`;
}

// Handle filter buttons
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        e.target.classList.add('active');
        
        currentFilter = e.target.dataset.filter;
        renderTasks();
    });
});