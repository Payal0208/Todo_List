function CompletedList({ completedTasks }) {
  return (
    <div className="mt-6">
      <h2 className="text-sm text-gray-400 mb-2">Completed</h2>

      {completedTasks.map(task => (
        <div
          key={task.id}
          className="bg-zinc-700 p-3 rounded mb-2 line-through text-gray-400"
        >
          {task.text}
        </div>
      ))}
    </div>
  )
}

export default CompletedList