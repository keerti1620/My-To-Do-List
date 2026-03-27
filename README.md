# My To-Do List Application

A simple, beginner-friendly Full-Stack To-Do List application. It uses Python and the **Flask framework** for the backend logic and plain HTML, Vanilla CSS, and JavaScript for the frontend.

## Project Structure

```text
SimpleToDOList/
│
├── app.py                # Main backend codebase (Flask) with CRUD operations
├── requirements.txt      # Python package dependencies
│
└── frontend/             # Folder holding all the User Interface content
    ├── index.html        # Web structure layout (Header, text input, action list)
    ├── style.css         # Styling elements ensuring UI is extremely clean and responsive
    └── script.js         # JavaScript fetch() logic to coordinate frontend inputs with backend requests
```

## How to Run Step-by-Step

1. **Install Python**: Ensure you have Python installed locally. If not, download and install from [python.org](https://www.python.org/).
2. **Open Terminal or Command Prompt**, go directly to your project mapping:
   ```bash
   cd d:/SimpleToDOList
   ```
3. **Optional (Create a Virtual Environment)**: Isolates your module installs locally.
   ```bash
   python -m venv venv
   # Execute inside Windows:
   venv\Scripts\activate
   ```
4. **Install Required Extensions (Flask)**:
   ```bash
   pip install -r requirements.txt
   ```
5. **Start Up the Backend Webserver**:
   ```bash
   python app.py
   ```
6. **Open Inside Browser**:
   Open Google Chrome, Edge, or an alternative, and visit URL: `http://127.0.0.1:5000`

## Core Concepts Explained Inside the Code

For educational purposes, detailed inline comments mapping closely to simple fundamental paradigms are placed inside files.
- **Variables**: They help handle individual IDs, properties like input strings, and boolean triggers during validations.
- **Data Types/Structures**: We utilized standard Python and JSON native properties. The backend uses Python `lists` to securely hold tasks globally, with each task styled as a `dictionary` mapping keys to dynamic values (`{"id": number, "title": string, "completed": boolean}`).
- **Flow Control (Conditions/Loops)**: You'll see Python loops sequentially navigating lists during deletions or modifications (`for loops`). You will also observe conditional `if..else` mappings resolving whether string inputs are blank or valid.
- **Functions and Routes**: Abstract configurations separated by `app.route(...)` execute specific local python functions dynamically parsing user input.
- **CRUD Integration**: Fully integrates Create (`POST`), Read (`GET`), Update (`PUT`), Delete (`DELETE`) requests using `fetch()` native in JS securely hitting Python variables!
