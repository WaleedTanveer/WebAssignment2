import TaskCard from './TaskCard'
import './KanbanColumn.css'

const moveMap = {
  todo: ['inprogress'],
  inprogress: ['todo', 'completed'],
  completed: ['inprogress'],
}

function KanbanColumn({ columnId, title, tasks, onMoveTask, onDeleteTask }) {
  const handleDragOver = (e) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  const handleDrop = (e) => {
    e.preventDefault()
    const taskId = e.dataTransfer.getData('text/plain')
    if (taskId) {
      onMoveTask(taskId, columnId)
    }
  }

  const colorClass = `kanban-column--${columnId}`

  return (
    <div
      className={`kanban-column ${colorClass}`}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="kanban-column__header">
        <div className="kanban-column__dot" />
        <h3 className="kanban-column__title">{title}</h3>
        <span className="kanban-column__count">{tasks.length}</span>
      </div>
      <div className="kanban-column__tasks">
        {tasks.length === 0 ? (
          <div className="kanban-column__empty">
            Drop tasks here
          </div>
        ) : (
          tasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onMove={onMoveTask}
              onDelete={onDeleteTask}
              availableMoves={moveMap[columnId]}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default KanbanColumn
