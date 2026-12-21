import { useState } from 'react'

export default function App() {
  const [count, setCount] = useState(0)
  const [tasks, setTasks] = useState(['Deploy frontend to Azure VM'])
  const [text, setText] = useState('')

  const addTask = (e) => {
    e.preventDefault()
    const value = text.trim()
    if (!value) return
    setTasks([...tasks, value])
    setText('')
  }

  return (
    <main className="page">
      <h1>Hello from my React app v1</h1>
      <p className="host">Served from {window.location.host}</p>

      <section>
        <h2>Counter</h2>
        <div className="row">
          <button onClick={() => setCount(count - 1)}>-</button>
          <output>{count}</output>
          <button onClick={() => setCount(count + 1)}>+</button>
        </div>
      </section>

      <section>
        <h2>Tasks</h2>
        <form className="row" onSubmit={addTask}>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a task"
            aria-label="New task"
          />
          <button type="submit">Add task</button>
        </form>
        <ul>
          {tasks.map((task, i) => (
            <li key={i}>{task}</li>
          ))}
        </ul>
      </section>
    </main>
  )
}
