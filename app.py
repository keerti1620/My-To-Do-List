from flask import Flask, jsonify, request

# Creating a Flask app instance. 
# 'static_folder' tells Flask where our frontend files are served from.
# 'static_url_path' is set to '' so that files are served at the root URL (e.g., /index.html)
app = Flask(__name__, static_url_path='', static_folder='frontend')

# --- Data Structures & Variables ---
# Data structures: A list to store our tasks in memory
tasks = []
# Variable: Integer to keep track of the next task ID
next_id = 1

# --- Flow Control & Functions ---

# Route to serve the main HTML page
@app.route('/')
def home():
    # Returns the main frontend file explicitly
    return app.send_static_file('index.html')

# GET /tasks -> Read operation to return all tasks
@app.route('/tasks', methods=['GET'])
def get_tasks():
    # Return the tasks list as JSON response
    return jsonify(tasks)

# POST /tasks -> Create operation to add a new task
@app.route('/tasks', methods=['POST'])
def add_task():
    # Calling global variables
    global next_id
    
    # Get the JSON data sent from the frontend request body
    data = request.json
    
    # Variables and Data types: Extracting string title
    title = data.get('title', '')
    
    # Flow Control (Conditions): Check if title is not empty string
    if title:
        # Dictionary representing a single task
        new_task = {
            'id': next_id,
            'title': title,
            'completed': False  # Default to False because it's a new task
        }
        
        # Add to our list structure
        tasks.append(new_task)
        
        # Increment to keep track of unique IDs
        next_id += 1
        
        # Return 201 Created Status
        return jsonify(new_task), 201
    else:
        # Return 400 Bad Request if the condition fails
        return jsonify({'error': 'Title is required'}), 400

# PUT /tasks/<id> -> Update operation to mark a task as completed
@app.route('/tasks/<int:task_id>', methods=['PUT'])
def complete_task(task_id):
    # Flow Control (Loops): Iterate through the list of tasks sequentially
    for task in tasks:
        # Flow Control (Conditions): Check if the current task's id matches the requested id
        if task['id'] == task_id:
            # Update the dictionary property
            task['completed'] = True
            return jsonify(task)
    
    # If the loop finishes and no matched task was found, return 404
    return jsonify({'error': 'Task not found'}), 404

# DELETE /tasks/<id> -> Delete operation to remove a task
@app.route('/tasks/<int:task_id>', methods=['DELETE'])
def delete_task(task_id):
    global tasks
    
    # Saving initial length for tracking
    initial_length = len(tasks)
    
    # Flow Control & Data structures: List comprehension to filter out deleted item
    tasks = [task for task in tasks if task['id'] != task_id]
    
    # Flow control (Conditions): Check if a task was actually removed from list
    if len(tasks) < initial_length:
        return jsonify({'message': 'Task deleted successfully'}), 200
    else:
        return jsonify({'error': 'Task not found'}), 404

# Script execution setup
if __name__ == '__main__':
    # Run the app locally for development
    app.run(debug=True)
