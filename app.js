document.addEventListener('DOMContentLoaded', () => {
    const taskForm = document.getElementById('taskForm');
    const taskList = document.getElementById('taskList');
    const filterAll = document.getElementById('filterAll');
    const filterActive = document.getElementById('filterActive');
    const filterCompleted = document.getElementById('filterCompleted');
    
    // API base URL - adjust when deploying to production
    const API_BASE_URL = 'http://localhost:5000/api';
    
    // Load tasks on page load
    loadTasks();
    
    // Event listeners
    taskForm.addEventListener('submit', addTask);
    filterAll.addEventListener('click', () => filterTasks('all'));
    filterActive.addEventListener('click', () => filterTasks('active'));
    filterCompleted.addEventListener('click', () => filterTasks('completed'));
    
    // Load all tasks from API
    async function loadTasks() {
        try {
            const response = await fetch(`${API_BASE_URL}/tasks`);
            if (!response.ok) throw new Error('Failed to fetch tasks');
            
            const tasks = await response.json();
            renderTasks(tasks);
        } catch (error) {
            console.error('Error loading tasks:', error);
            showNotification('Error loading tasks', 'error');
        }
    }
    
    // Render tasks in the DOM
    function renderTasks(tasks) {
        taskList.innerHTML = '';
        
        if (tasks.length === 0) {
            taskList.innerHTML = `
                <div class="text-center py-8 text-gray-500">
                    <i class="fa fa-inbox text-4xl mb-2"></i>
                    <p>No tasks found</p>
                    <p class="text-sm mt-1">Add your first task above</p>
                </div>
            `;
            return;
        }
        
        tasks.forEach(task => {
            const taskElement = createTaskElement(task);
            taskList.appendChild(taskElement);
        });
    }
    
    // Create a single task element
    function createTaskElement(task) {
        const div = document.createElement('div');
        div.className = `task-item p-4 border-b last:border-0 ${task.priority}-priority ${task.completed ? 'completed' : ''}`;
        div.dataset.id = task.id;
        
        div.innerHTML = `
            <div class="flex justify-between items-start">
                <div>
                    <h3 class="task-title font-medium ${task.completed ? 'text-gray-500' : ''}">${task.title}</h3>
                    ${task.description ? `<p class="text-sm text-gray-600 mt-1">${task.description}</p>` : ''}
                    <div class="flex items-center mt-2 gap-3">
                        <span class="priority-badge priority-${task.priority}">${task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}</span>
                        <span class="text-xs text-gray-500">Created: ${new Date(task.created_at).toLocaleDateString()}</span>
                    </div>
                </div>
                <div class="flex gap-2">
                    <button class="toggle-complete p-2 text-gray-500 hover:text-green-500" title="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}">
                        <i class="fa ${task.completed ? 'fa-check-circle' : 'fa-circle-o'}"></i>
                    </button>
                    <button class="delete-task p-2 text-gray-500 hover:text-red-500" title="Delete task">
                        <i class="fa fa-trash-o"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Add event listeners to task buttons
        div.querySelector('.toggle-complete').addEventListener('click', () => toggleComplete(task.id));
        div.querySelector('.delete-task').addEventListener('click', () => deleteTask(task.id));
        
        return div;
    }
    
    // Add a new task
    async function addTask(e) {
        e.preventDefault();
        
        const title = document.getElementById('title').value;
        const description = document.getElementById('description').value;
        const priority = document.getElementById('priority').value;
        
        const newTask = {
            title,
            description,
            priority,
            completed: false
        };
        
        try {
            const response = await fetch(`${API_BASE_URL}/tasks`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(newTask)
            });
            
            if (!response.ok) throw new Error('Failed to add task');
            
            // Reset form and reload tasks
            taskForm.reset();
            loadTasks();
            showNotification('Task added successfully', 'success');
        } catch (error) {
            console.error('Error adding task:', error);
            showNotification('Error adding task', 'error');
        }
    }
    
    // Toggle task completion status
    async function toggleComplete(taskId) {
        try {
            const response = await fetch(`${API_BASE_URL}/tasks/${taskId}/toggle`, {
                method: 'PATCH'
            });
            
            if (!response.ok) throw new Error('Failed to update task');
            
            loadTasks();
            showNotification('Task updated', 'success');
        } catch (error) {
            console.error('Error updating task:', error);
            showNotification('Error updating task', 'error');
        }
    }
    
    // Delete a task
    async function deleteTask(taskId) {
        if (!confirm('Are you sure you want to delete this task?')) return;
        
        try {
            const response = await fetch(`${API_BASE_URL}/tasks/${taskId}`, {
                method: 'DELETE'
            });
            
            if (!response.ok) throw new Error('Failed to delete task');
            
            loadTasks();
            showNotification('Task deleted', 'success');
        } catch (error) {
            console.error('Error deleting task:', error);
            showNotification('Error deleting task', 'error');
        }
    }
    
    // Filter tasks based on status
    async function filterTasks(filter) {
        try {
            let url = `${API_BASE_URL}/tasks`;
            if (filter !== 'all') {
                url += `?filter=${filter}`;
            }
            
            const response = await fetch(url);
            if (!response.ok) throw new Error('Failed to fetch tasks');
            
            const tasks = await response.json();
            renderTasks(tasks);
            
            // Update active filter button
            [filterAll, filterActive, filterCompleted].forEach(btn => {
                btn.classList.remove('bg-blue-500', 'text-white');
                btn.classList.add('bg-gray-200');
            });
            
            const activeBtn = filter === 'all' ? filterAll : 
                             filter === 'active' ? filterActive : filterCompleted;
            activeBtn.classList.remove('bg-gray-200');
            activeBtn.classList.add('bg-blue-500', 'text-white');
            
        } catch (error) {
            console.error('Error filtering tasks:', error);
            showNotification('Error filtering tasks', 'error');
        }
    }
    
    // Show notification
    function showNotification(message, type) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `fixed bottom-4 right-4 px-4 py-3 rounded-md shadow-lg ${
            type === 'success' ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
        } transform translate-y-10 opacity-0 transition-all duration-300`;
        
        notification.innerHTML = `
            <i class="fa ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'} mr-2"></i>
            ${message}
        `;
        
        // Add to document
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.classList.remove('translate-y-10', 'opacity-0');
        }, 10);
        
        // Remove after delay
        setTimeout(() => {
            notification.classList.add('translate-y-10', 'opacity-0');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }
});
