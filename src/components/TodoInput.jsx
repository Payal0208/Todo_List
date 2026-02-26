import { useState } from "react"

function TodoInput({ addTask }) {
  const [input, setInput] = useState("")

  const handleAdd = () => {
    if (!input.trim()) return
    addTask(input)
    setInput("")
  }

  return (
    <div className="flex gap-3">
      <input
        type="text"
        placeholder="Add a task..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="flex-1 px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-white"
      />

      <button
        onClick={handleAdd}
        className="px-4 py-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition text-white"
      >
        Add
      </button>
    </div>
  )
}

export default TodoInput