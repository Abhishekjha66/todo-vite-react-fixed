// Added state and props logic
import React, { useState } from 'react'
import Header from './components/Header'
import ToDoList from './components/ToDoList'

export default function App() {
  const [tasks, setTasks] = useState([
    { id: Date.now(), text: 'Sample task — edit me', completed: false }
  ])

  const addTask = (text) => {
    if (!text.trim()) return
    const newTask = { id: Date.now() + Math.random(), text, completed: false }
    setTasks(prev => [newTask, ...prev])
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const toggleComplete = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const editTask = (id, newText) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t))
  }

  return (
    <div className="container">
      <Header />
      <main>
        <ToDoList
          tasks={tasks}
          addTask={addTask}
          deleteTask={deleteTask}
          toggleComplete={toggleComplete}
          editTask={editTask}
        />
      </main>
    </div>
  )
}
