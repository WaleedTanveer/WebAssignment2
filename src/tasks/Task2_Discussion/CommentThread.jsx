import { useState } from 'react'
import CommentForm from './CommentForm'
import './CommentThread.css'

function countReplies(comment) {
  return comment.replies.reduce((sum, r) => sum + 1 + countReplies(r), 0)
}

function CommentThread({ comment, onLike, onDelete, onReply, depth = 0 }) {
  const [showReplyForm, setShowReplyForm] = useState(false)
  const replyCount = countReplies(comment)

  const handleReply = (text) => {
    onReply(comment.id, text)
    setShowReplyForm(false)
  }

  return (
    <div className="comment-thread" style={{ marginLeft: depth > 0 ? 24 : 0 }}>
      <div className="comment-thread__card">
        <div className="comment-thread__avatar">
          {comment.text.charAt(0).toUpperCase()}
        </div>
        <div className="comment-thread__body">
          <p className="comment-thread__text">{comment.text}</p>
          <div className="comment-thread__actions">
            <button
              className="comment-thread__action-btn comment-thread__action-btn--like"
              onClick={() => onLike(comment.id)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3" />
              </svg>
              <span>{comment.likes}</span>
            </button>
            <button
              className="comment-thread__action-btn"
              onClick={() => setShowReplyForm(!showReplyForm)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              Reply
            </button>
            {replyCount > 0 && (
              <span className="comment-thread__reply-count">
                {replyCount} {replyCount === 1 ? 'reply' : 'replies'}
              </span>
            )}
            <button
              className="comment-thread__action-btn comment-thread__action-btn--delete"
              onClick={() => onDelete(comment.id)}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="3 6 5 6 21 6" />
                <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              </svg>
              Delete
            </button>
          </div>

          {showReplyForm && (
            <div className="comment-thread__reply-form">
              <CommentForm
                onSubmit={handleReply}
                placeholder="Write a reply..."
                autoFocus
                compact
              />
            </div>
          )}
        </div>
      </div>

      {comment.replies.length > 0 && (
        <div className="comment-thread__replies">
          {comment.replies.map(reply => (
            <CommentThread
              key={reply.id}
              comment={reply}
              onLike={onLike}
              onDelete={onDelete}
              onReply={onReply}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default CommentThread
