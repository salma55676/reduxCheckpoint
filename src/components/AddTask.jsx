import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from '../redux/taskSlice'

function AddTask() {
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  const handleAdd = () => {
    if (text.trim() === '') return

    dispatch(addTask({
      id: Date.now(),
      description: text,
      isDone: false
    }))
    setText('')
  }

  return (
    <div className="input-group mb-3">
      <input
        className="form-control"
        type="text"
        placeholder="Add a new task..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleAdd}>
        Add
      </button>
    </div>
  )
}

export default AddTask
