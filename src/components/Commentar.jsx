import React, { useState, useRef, useCallback, memo } from 'react';
import { MessageCircle, UserCircle2, Loader2, AlertCircle, Send, X } from 'lucide-react';

// ── localStorage-based comment system (no Firebase) ──────────

const STORAGE_KEY = 'portfolio-comments';

const loadComments = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveComments = (comments) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(comments));
};

const formatDate = (isoString) => {
  if (!isoString) return '';
  const date = new Date(isoString);
  const now = new Date();
  const diffMs = now - date;
  const diffMin = Math.floor(diffMs / 60000);
  const diffHr = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHr / 24);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  if (diffHr < 24) return `${diffHr}h ago`;
  if (diffDay < 7) return `${diffDay}d ago`;
  return new Intl.DateTimeFormat('en-US', { year: 'numeric', month: 'short', day: 'numeric' }).format(date);
};

const Comment = memo(({ comment }) => (
  <div className="px-4 pt-4 pb-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group hover:shadow-lg hover:-translate-y-0.5 hover:border-[#00d4ff]/20">
    <div className="flex items-start gap-3">
      <div className="p-2 rounded-full bg-[#7b2ff7]/20 text-[#7b2ff7] group-hover:bg-[#7b2ff7]/30 transition-colors">
        <UserCircle2 className="w-5 h-5" />
      </div>
      <div className="flex-grow min-w-0">
        <div className="flex items-center justify-between gap-4 mb-2">
          <h4 className="font-medium text-white truncate">{comment.userName}</h4>
          <span className="text-xs text-gray-400 whitespace-nowrap">{formatDate(comment.createdAt)}</span>
        </div>
        <p className="text-gray-300 text-sm break-words leading-relaxed">{comment.content}</p>
      </div>
    </div>
  </div>
));

const CommentForm = memo(({ onSubmit, isSubmitting }) => {
  const [newComment, setNewComment] = useState('');
  const [userName, setUserName] = useState('');
  const textareaRef = useRef(null);

  const handleTextareaChange = useCallback((e) => {
    setNewComment(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, []);

  const handleSubmit = useCallback((e) => {
    e.preventDefault();
    if (!newComment.trim() || !userName.trim()) return;
    onSubmit({ newComment, userName });
    setNewComment('');
    setUserName('');
    if (textareaRef.current) textareaRef.current.style.height = 'auto';
  }, [newComment, userName, onSubmit]);

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-1">
        <label className="block text-sm font-medium text-white">
          Name <span className="text-[#ff6b35]">*</span>
        </label>
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name"
          className="w-full p-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#00d4ff]/50 focus:ring-2 focus:ring-[#00d4ff]/20 transition-all"
          required
        />
      </div>

      <div className="space-y-1">
        <label className="block text-sm font-medium text-white">
          Message <span className="text-[#ff6b35]">*</span>
        </label>
        <textarea
          ref={textareaRef}
          value={newComment}
          onChange={handleTextareaChange}
          placeholder="Write your message here..."
          className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-[#00d4ff]/50 focus:ring-2 focus:ring-[#00d4ff]/20 transition-all resize-none min-h-[100px]"
          required
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="relative w-full h-12 bg-gradient-to-r from-[#00d4ff] via-[#7b2ff7] to-[#ff6b35] rounded-xl font-medium text-white overflow-hidden group transition-all duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-[#7b2ff7]/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <div className="absolute inset-0 bg-white/10 translate-y-12 group-hover:translate-y-0 transition-transform duration-300" />
        <div className="relative flex items-center justify-center gap-2">
          {isSubmitting ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Posting...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Post Comment</span>
            </>
          )}
        </div>
      </button>
    </form>
  );
});

const Komentar = () => {
  const [comments, setComments] = useState(loadComments);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleCommentSubmit = useCallback(({ newComment, userName }) => {
    setError('');
    setIsSubmitting(true);
    try {
      const newEntry = {
        id: Date.now().toString(),
        content: newComment,
        userName,
        createdAt: new Date().toISOString(),
      };
      const updated = [newEntry, ...comments];
      setComments(updated);
      saveComments(updated);
    } catch {
      setError('Failed to post comment. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [comments]);

  return (
    <div className="w-full bg-gradient-to-b from-white/10 to-white/5 rounded-2xl overflow-hidden backdrop-blur-xl shadow-xl">
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-[#7b2ff7]/20">
            <MessageCircle className="w-6 h-6 text-[#7b2ff7]" />
          </div>
          <h3 className="text-xl font-semibold text-white">
            Guestbook <span className="text-[#00d4ff]">({comments.length})</span>
          </h3>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {error && (
          <div className="flex items-center gap-2 p-4 text-red-400 bg-red-500/10 border border-red-500/20 rounded-xl">
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{error}</p>
          </div>
        )}

        <CommentForm onSubmit={handleCommentSubmit} isSubmitting={isSubmitting} />

        <div className="space-y-4 max-h-[300px] overflow-y-auto custom-scrollbar pr-1">
          {comments.length === 0 ? (
            <div className="text-center py-8">
              <UserCircle2 className="w-12 h-12 text-[#7b2ff7] mx-auto mb-3 opacity-50" />
              <p className="text-gray-400">No messages yet. Be the first!</p>
            </div>
          ) : (
            comments.map((comment) => (
              <Comment key={comment.id} comment={comment} />
            ))
          )}
        </div>
      </div>

      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(255,255,255,0.05); border-radius: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(0,212,255,0.4); border-radius: 6px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(0,212,255,0.6); }
      `}</style>
    </div>
  );
};

export default Komentar;