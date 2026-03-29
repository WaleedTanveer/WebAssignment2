import { useState } from 'react'
import { generateId } from '../../utils/idGenerator'
import CommentForm from './CommentForm'
import CommentThread from './CommentThread'
import './DiscussionApp.css'

function updateCommentTree(comments, targetId, updateFn) {
  return comments.map(c => {
    if (c.id === targetId) return updateFn(c)
    return { ...c, replies: updateCommentTree(c.replies, targetId, updateFn) }
  })
}

function deleteFromTree(comments, targetId) {
  return comments
    .filter(c => c.id !== targetId)
    .map(c => ({ ...c, replies: deleteFromTree(c.replies, targetId) }))
}

function DiscussionApp() {
  const [comments, setComments] = useState([])

  const handleAddComment = (text) => {
    const newComment = {
      id: generateId(),
      text,
      likes: 0,
      replies: [],
    }
    setComments(prev => [newComment, ...prev])
  }

  const handleLike = (id) => {
    setComments(prev =>
      updateCommentTree(prev, id, c => ({ ...c, likes: c.likes + 1 }))
    )
  }

  const handleDelete = (id) => {
    setComments(prev => deleteFromTree(prev, id))
  }

  const handleReply = (parentId, text) => {
    const newReply = {
      id: generateId(),
      text,
      likes: 0,
      replies: [],
    }
    setComments(prev =>
      updateCommentTree(prev, parentId, c => ({
        ...c,
        replies: [...c.replies, newReply],
      }))
    )
  }

  const totalComments = comments.reduce(function countAll(sum, c) {
    return sum + 1 + c.replies.reduce(countAll, 0)
  }, 0)

  return (
    <div className="discussion">
      <div className="discussion__header">
        <div>
          <h2 className="discussion__title">Discussion Thread</h2>
          <p className="discussion__subtitle">Share your thoughts and reply to others</p>
        </div>
        <div className="discussion__stats">
          <span className="discussion__stat">
            {totalComments} {totalComments === 1 ? 'comment' : 'comments'}
          </span>
        </div>
      </div>

      <div className="discussion__form-wrapper">
        <CommentForm onSubmit={handleAddComment} placeholder="Start a new discussion..." />
      </div>

      <div className="discussion__threads">
        {comments.length === 0 ? (
          <div className="discussion__empty">
            <span className="discussion__empty-icon">💬</span>
            <p>No comments yet</p>
            <span className="discussion__empty-hint">Be the first to share your thoughts</span>
          </div>
        ) : (
          comments.map(comment => (
            <CommentThread
              key={comment.id}
              comment={comment}
              onLike={handleLike}
              onDelete={handleDelete}
              onReply={handleReply}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default DiscussionApp
