import { useState } from "react"

function TodoContainer() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState("")
  const [dueTime, setDueTime] = useState("")

  const addTask = () => {
    if (input.trim() === "" || dueTime === "") {
      alert("Please enter task and time")
      return
    }

    const newTask = {
      id: Date.now(),
      text: input,
      due: dueTime,
      completed: false
    }

    setTasks([...tasks, newTask])
    setInput("")
    setDueTime("")
  }

  const completeTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: true } : task
    ))
  }

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const pending = tasks.filter(task => !task.completed)
  const completed = tasks.filter(task => task.completed)

  const isOverdue = (due) => {
    return new Date(due) < new Date()
  }

  return (
    <div className="w-full max-w-6xl grid md:grid-cols-2 gap-8">

      {/* 📝 Pending Tasks */}
      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/10">
        <h2 className="text-2xl font-semibold mb-6">My Tasks</h2>

        {/* Input Section */}
        <div className="flex flex-col gap-3 mb-6">

          <input
            type="text"
            placeholder="Add a task..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <input
            type="datetime-local"
            value={dueTime}
            onChange={(e) => setDueTime(e.target.value)}
            className="px-4 py-2 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />

          <button
            onClick={addTask}
            className="bg-indigo-600 hover:bg-indigo-700 px-5 py-2 rounded-lg font-medium transition"
          >
            Add Task
          </button>
        </div>

        {/* Pending List */}
        <div className="space-y-3">
          {pending.length === 0 && (
            <p className="text-gray-400 text-sm">No pending tasks</p>
          )}

          {pending.map(task => (
            <div
              key={task.id}
              className={`flex justify-between items-center p-4 rounded-lg ${
                isOverdue(task.due)
                  ? "bg-red-900/40 border border-red-500/40"
                  : "bg-white/10"
              }`}
            >
              <div>
                <p className="font-medium">{task.text}</p>
                <p className="text-xs text-gray-400">
                  Due: {new Date(task.due).toLocaleString()}
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => completeTask(task.id)}
                  className="bg-green-500 hover:bg-green-600 px-3 py-1 rounded-md text-sm"
                >
                  Complete
                </button>

                <button
                  onClick={() => deleteTask(task.id)}
                  className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ✅ Completed Tasks */}
      <div className="bg-white/10 backdrop-blur-xl p-6 rounded-2xl shadow-xl border border-white/10">
        <h2 className="text-2xl font-semibold mb-6">Completed</h2>

        <div className="space-y-3">
          {completed.length === 0 && (
            <p className="text-gray-400 text-sm">No completed tasks</p>
          )}

          {completed.map(task => (
            <div
              key={task.id}
              className="flex justify-between items-center bg-white/10 p-4 rounded-lg"
            >
              <div>
                <p className="line-through text-gray-400">
                  {task.text}
                </p>
                <p className="text-xs text-gray-500">
                  Due: {new Date(task.due).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded-md text-sm"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  )
}

export default TodoContainer