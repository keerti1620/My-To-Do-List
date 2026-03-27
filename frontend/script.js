// Document Variables: Selecting key elements from the DOM for interaction
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

/**
 * Function (GET): Fetch all tasks from backend and display them
 */
async function fetchTasks() {
    try {
        const response = await fetch('/tasks');
        
        // Data type: Array (List) of parsed JSON objects (Dictionaries)
        const tasks = await response.json();
        
        // Clear the list first to avoid duplication
        taskList.innerHTML = '';
        
        // Flow Control (Loop): iterate over each task dictionary in the list
        tasks.forEach(task => {
            renderTask(task);
        });
    } catch (error) {
        console.error('Error fetching tasks:', error);
    }
}

/**
 * Function: Create HTML representation for a single task dictionary
 */
function renderTask(task) {
    // Variables: Create a new list item element (li)
    const li = document.createElement('li');
    li.className = 'task-item';
    
    // Flow Control (Condition): Check if task is completed to apply specific styling class
    if (task.completed) {
        li.classList.add('completed');
    }

    // Creating internal markup structurally using string literal interpolation
    li.innerHTML = `
        <div class="task-content">
            <span class="task-text">${task.title}</span>
        </div>
        <div class="task-actions">
            <!-- If statement encoded conditionally -->
            ${!task.completed ? `<button class="btn-complete" onclick="completeTask(${task.id})">Complete</button>` : ''}
            <button class="btn-delete" onclick="deleteTask(${task.id})">Delete</button>
        </div>
    `;

    // Add to the overarching DOM layout
    taskList.appendChild(li);
}

/**
 * Function (POST): Add a new task dynamically
 */
async function addTask() {
    // Variables: getting the string value from standard input
    const title = taskInput.value.trim();
    
    // Flow control (if statement): preventing submission if input is completely empty space
    if (title === '') {
        alert('Please enter a task.');
        return;
    }

    try {
        // Data structure: Javascript Object representing JSON payload layout
        const payload = { title: title };
        
        // Sending POST request to local Flask backend
        const response = await fetch('/tasks', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            // Flow Control: Add workflow successful -> wipe input field clean & refresh
            taskInput.value = '';
            fetchTasks(); // fetch all updated states manually
        }
    } catch (error) {
        console.error('Error adding task:', error);
    }
}

/**
 * Function (PUT): Mark a task uniquely as completed
 */
async function completeTask(id) {
    try {
        // Sending PUT request specifically to matched ID route
        const response = await fetch(`/tasks/${id}`, {
            method: 'PUT'
        });

        // Condition verification map
        if (response.ok) {
            // Task resolved layout re-rendered dynamically
            fetchTasks();
        }
    } catch (error) {
        console.error('Error completing task:', error);
    }
}

/**
 * Function (DELETE): Remove a task exclusively 
 */
async function deleteTask(id) {
    try {
        // Sending DELETE request specifically pointing to resource identified by integer ID
        const response = await fetch(`/tasks/${id}`, {
            method: 'DELETE'
        });

        // Condition verification
        if (response.ok) {
            // Refresh main interface with remainder list
            fetchTasks();
        }
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// System Event Listening -> Connects User Actions (Clicks/Type) to JavaScript Handlers
addButton.addEventListener('click', addTask);

// Flow control (Listener condition): Enter key enables addition functionality directly
taskInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        addTask();
    }
});

// Initialization Step: Load original task pool dynamically on load cycle 1
fetchTasks();
