import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTask, editTask } from '../redux/taskSlice'

function Task({ task }) {
  const dispatch = useDispatch()
  const [isEditing, setIsEditing] = useState(false)
  const [text, setText] = useState(task.description)

  const saveEdit = () => {
    dispatch(editTask({ id: task.id, description: text }))
    setIsEditing(false)
  }

  return (
    <div className="card mb-2">
      <div className="card-body d-flex justify-content-between align-items-center">
        <div>
          <input
            className="form-check-input me-2"
            type="checkbox"
            checked={task.isDone}
            onChange={() => dispatch(toggleTask(task.id))}
          />

          {isEditing ? (
            <input
              className="form-control d-inline w-75"
              value={text}
              onChange={(e) => setText(e.target.value)}
            />
          ) : (
            <span className={task.isDone ? 'task-done' : ''}>
              {task.description}
            </span>
          )}
        </div>

        {isEditing ? (
          <button className="btn btn-success btn-sm" onClick={saveEdit}>
            Save
          </button>
        ) : (
          <button className="btn btn-warning btn-sm" onClick={() => setIsEditing(true)}>
            Edit
          </button>
        )}
      </div>
    </div>
  )
}

export default Task