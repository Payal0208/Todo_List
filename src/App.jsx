import TodoContainer from "./components/TodoContainer"

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 text-white">
      
      {/* Navbar */}
      <nav className="bg-black/40 backdrop-blur-md border-b border-white/10 p-5 shadow-lg">
        <h1 className="text-3xl font-bold text-center tracking-wide">
          📋 Tasks
        </h1>
      </nav>

      {/* Main Content */}
      <div className="flex items-center justify-center p-10">
        <TodoContainer />
      </div>

    </div>
  )
}

export default App