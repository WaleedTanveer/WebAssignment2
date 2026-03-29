import './TaskCard.css'

const columnLabels = {
  todo: 'Todo',
  inprogress: 'In Progress',
  completed: 'Completed',
}

function TaskCard({ task, onMove, onDelete, availableMoves }) {
  const handleDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id)
    e.dataTransfer.effectAllowed = 'move'
  }

  return (
    <div className="task-card" draggable onDragStart={handleDragStart}>
      <p className="task-card__title">{task.title}</p>
      <div className="task-card__actions">
        {availableMoves.map(status => (
          <button
            key={status}
            className="task-card__move-btn"
            onClick={() => onMove(task.id, status)}
            title={`Move to ${columnLabels[status]}`}
          >
            {status === 'todo' && '← Todo'}
            {status === 'inprogress' && (task.status === 'todo' ? 'In Progress →' : '← In Progress')}
            {status === 'completed' && 'Completed →'}
          </button>
        ))}
        <button
          className="task-card__delete-btn"
          onClick={() => onDelete(task.id)}
          title="Delete task"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default TaskCard
