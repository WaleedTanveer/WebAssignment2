import { useState } from 'react'
import { generateId } from '../../utils/idGenerator'
import AddTaskForm from './AddTaskForm'
import KanbanColumn from './KanbanColumn'
import './KanbanApp.css'

const columns = [
  { id: 'todo', title: 'Todo' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'completed', title: 'Completed' },
]

function KanbanApp() {
  const [tasks, setTasks] = useState([])

  const handleAddTask = (title) => {
    setTasks(prev => [...prev, { id: generateId(), title, status: 'todo' }])
  }

  const handleMoveTask = (id, newStatus) => {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, status: newStatus } : t))
    )
  }

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="kanban">
      <div className="kanban__header">
        <div>
          <h2 className="kanban__title">Kanban Board</h2>
          <p className="kanban__subtitle">Drag tasks or use buttons to move them between columns</p>
        </div>
        <div className="kanban__stats">
          {columns.map(col => (
            <span key={col.id} className={`kanban__stat kanban__stat--${col.id}`}>
              {col.title}: {tasks.filter(t => t.status === col.id).length}
            </span>
          ))}
        </div>
      </div>

      <AddTaskForm onAddTask={handleAddTask} />

      <div className="kanban__board">
        {columns.map(col => (
          <KanbanColumn
            key={col.id}
            columnId={col.id}
            title={col.title}
            tasks={tasks.filter(t => t.status === col.id)}
            onMoveTask={handleMoveTask}
            onDeleteTask={handleDeleteTask}
          />
        ))}
      </div>
    </div>
  )
}

export default KanbanApp
