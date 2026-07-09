# Kanban Board

A clean and responsive Kanban Board built with **HTML, CSS, and Vanilla JavaScript**. The project focuses on learning core JavaScript concepts without using frameworks or external libraries.

## Features

* ✅ Add tasks
* ✏️ Edit tasks
* 🗑️ Delete tasks
* 💾 Persistent storage using Local Storage
* 🔄 Automatic rendering from a JavaScript array
* 📦 Event delegation for Edit/Delete actions
* 📝 Reusable popup for both Add and Edit modes
* 📊 Live task counters for each column
* 🖱️ Drag & Drop between columns
* 🎨 Visual hover feedback while dragging

## Technologies Used

* HTML5
* CSS3
* Vanilla JavaScript (ES6)

## Project Structure

```text
.
├── index.html
├── style.css
├── script.js
└── README.md
```

## How It Works

Each task is stored as an object:

```javascript
{
    id: Date.now(),
    status: "todo", // todo | processing | done
    title: "Task title",
    description: "Task description"
}
```

The application follows a simple architecture:

1. Update the JavaScript array.
2. Save the array to Local Storage.
3. Re-render the UI from the array.
4. Update the task counters.

This keeps the UI synchronized with the application state and avoids manually manipulating DOM elements after every action.

## Drag & Drop Flow

1. `dragstart`

   * Store the dragged task ID.

2. `dragover`

   * Allow dropping with `preventDefault()`.
   * Display a hover effect on valid columns.

3. `drop`

   * Update the task's status.
   * Save to Local Storage.
   * Re-render the board.
   * Update task counts.

4. `dragend`

   * Remove any remaining hover effects.

## Getting Started

1. Clone the repository:

```bash
git clone https://github.com/codeyry/kanban-board.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

No installation or build tools are required.

## Future Improvements

* Reorder tasks within the same column
* Due dates
* Task priorities
* Labels and tags
* Search and filtering
* Dark/Light mode
* Responsive improvements
* Drag animations
* Keyboard accessibility

## Author

**Codeyry**

* GitHub: https://github.com/codeyry
* Telegram: https://t.me/codeyry

## License

This project is open source and available under the MIT License.
