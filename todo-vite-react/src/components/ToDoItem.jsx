import React, { useState } from 'react'

export default function ToDoItem({ task, deleteTask, toggleComplete, editTask }) {
  const [editing, setEditing] = useState(false)
  const [value, setValue] = useState(task.text)

  const save = () => {
    const trimmed = value.trim()
    if (trimmed.length === 0) return
    editTask(task.id, trimmed)
    setEditing(false)
  }

  return (
    <div className="item">
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleComplete(task.id)}
      />
      <div className={`text ${task.completed ? 'completed' : ''}`}>
        {editing ? (
          <input
            className="edit-input"
            value={value}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') save() }}
            onBlur={save}
            autoFocus
          />
        ) : (
          <span onDoubleClick={() => setEditing(true)}>{task.text}</span>
        )}
      </div>

      <button className="icon-btn" onClick={() => setEditing(true)} title="Edit">✏️</button>
      <button className="icon-btn" onClick={() => deleteTask(task.id)} title="Delete">🗑️</button>
    </div>
  )
}
