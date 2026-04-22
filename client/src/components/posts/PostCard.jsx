import React from 'react';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { ArrowBigUp, MessageSquare, Building2, User } from 'lucide-react';

const typeColors = {
  experience: 'bg-indigo-100 text-indigo-700',
  tip: 'bg-emerald-100 text-emerald-700',
  resource: 'bg-amber-100 text-amber-700',
  discussion: 'bg-rose-100 text-rose-700'
};

const PostCard = ({ post, onUpvote }) => {
  const isUpvoted = false; // We will integrate with real store later or pass as prop
  
  return (
    <div className="card mb-4 group cursor-pointer hover:border-primary/30">
      <Link to={`/posts/${post._id}`} className="block">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className={`badge capitalize ${typeColors[post.type] || 'bg-slate-100 text-slate-700'}`}>
              {post.type}
            </span>
            {post.company && (
              <Link 
                to={`/companies/${post.company._id}`} 
                className="badge bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1"
                onClick={(e) => e.stopPropagation()}
              >
                <Building2 size={12} />
                {post.company.name}
              </Link>
            )}
            {post.batch && (
              <span className="badge bg-slate-100 text-slate-600">Class of '{post.batch.toString().slice(-2)}</span>
            )}
          </div>
          <span className="text-xs text-text-muted whitespace-nowrap">
            {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
          </span>
        </div>

        <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-text-secondary text-sm line-clamp-3 mb-4">
          {post.content}
        </p>

        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags?.map(tag => (
            <span key={tag} className="text-xs text-text-muted bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
              #{tag}
            </span>
          ))}
        </div>
      </Link>

      <div className="flex items-center justify-between pt-3 border-t border-slate-100 mt-2">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-semibold">
            {post.author?.avatar || post.author?.name?.charAt(0) || <User size={14} />}
          </div>
          <span className="text-sm font-medium text-text-secondary">
            {post.author?.name || 'Anonymous'}
          </span>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={(e) => {
              e.preventDefault();
              onUpvote?.(post._id);
            }}
            className={`flex items-center gap-1 px-2 py-1 rounded-lg transition-colors ${
              isUpvoted ? 'text-primary bg-primary/10' : 'text-text-muted hover:bg-slate-100 hover:text-text-primary'
            }`}
          >
            <ArrowBigUp size={18} className={isUpvoted ? 'fill-current' : ''} />
            <span className="text-xs font-medium">{post.upvoteCount}</span>
          </button>
          
          <div className="flex items-center gap-1 px-2 py-1 text-text-muted">
            <MessageSquare size={16} />
            <span className="text-xs font-medium">{post.comments?.length || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostCard;
