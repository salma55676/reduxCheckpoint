import { useSelector, useDispatch } from 'react-redux'
import { setFilter } from '../redux/taskSlice'
import Task from './Task'

function ListTask() {
  const { list, filter } = useSelector(state => state.tasks)
  const dispatch = useDispatch()

  const filteredTasks = list.filter(task => {
    if (filter === 'done') return task.isDone
    if (filter === 'notDone') return !task.isDone
    return true
  })

  return (
    <>
      <div className="btn-group mb-3 w-100">
        <button className="btn btn-outline-secondary" onClick={() => dispatch(setFilter('all'))}>All</button>
        <button className="btn btn-outline-success" onClick={() => dispatch(setFilter('done'))}>Done</button>
        <button className="btn btn-outline-danger" onClick={() => dispatch(setFilter('notDone'))}>Not Done</button>
      </div>

      {filteredTasks.length === 0 && (
        <p className="text-center text-muted">No tasks found</p>
      )}

      {filteredTasks.map(task => (
        <Task key={task.id} task={task} />
      ))}
    </>
  )
}

export default ListTask
