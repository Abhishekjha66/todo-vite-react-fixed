// Added event handling features (add, edit, delete, complete)
import React, { useState } from 'react'
import ToDoItem from './ToDoItem'

export default function ToDoList({ tasks, addTask, deleteTask, toggleComplete, editTask }) {
  const [text, setText] = useState('')

  const handleAdd = (e) => {
    e.preventDefault()
    addTask(text)
    setText('')
  }

  return (
    <section className="card">
      <form className="add-form" onSubmit={handleAdd}>
        <input
          className="input"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Add a new task..."
        />
        <button className="btn" type="submit">Add</button>
      </form>

      <div className="list">
        {tasks.length === 0 ? (
          <div className="small-muted">No tasks yet. Add one above.</div>
        ) : (
          tasks.map(task => (
            <ToDoItem
              key={task.id}
              task={task}
              deleteTask={deleteTask}
              toggleComplete={toggleComplete}
              editTask={editTask}
            />
          ))
        )}
      </div>
    </section>
  )
}
