import AddTask from './components/AddTask'
import ListTask from './components/ListTask'

function App() {
  return (
    <div className="container mt-5">
      <div className="todo-container">
        <h2 className="text-center mb-4">Redux ToDo App</h2>
        <AddTask />
        <ListTask />
      </div>
    </div>
  )
}

export default App
