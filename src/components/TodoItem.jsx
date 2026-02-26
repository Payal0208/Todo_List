function TodoItem({ task, completeTask }) {
  return (
    <div className="flex items-center justify-between bg-slate-800 px-4 py-3 rounded-lg hover:bg-slate-700 transition">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          onChange={() => completeTask(task.id)}
          className="w-4 h-4 accent-green-500"
        />
        <span className="text-white">{task.text}</span>
      </div>

      <button
        onClick={() => completeTask(task.id)}
        className="text-xs bg-green-600 px-3 py-1 rounded-md hover:bg-green-700 transition text-white"
      >
        Done
      </button>
    </div>
  )
}

export default TodoItem