import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPostById, toggleUpvote, addComment } from '../api/posts.api';
import { formatDistanceToNow } from 'date-fns';
import { ArrowBigUp, Building2, User, Send } from 'lucide-react';
import useAuthStore from '../store/authStore';

const PostDetail = () => {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const { user } = useAuthStore();

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const data = await getPostById(id);
        setPost(data);
      } catch (error) {
        console.error('Failed to load post', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPost();
  }, [id]);

  const handleUpvote = async () => {
    try {
      const res = await toggleUpvote(id);
      setPost(prev => ({
        ...prev,
        upvoteCount: res.upvoteCount,
        upvotes: res.upvoted 
          ? [...prev.upvotes, user.id] 
          : prev.upvotes.filter(uid => uid !== user.id)
      }));
    } catch (error) {
      console.error('Upvote failed', error);
    }
  };

  const submitComment = async (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      const newComment = await addComment(id, { content: commentText, isAnonymous });
      // update local
      const commentWithAuthor = {
        ...newComment,
        author: isAnonymous ? { name: 'Anonymous' } : user
      };
      setPost(prev => ({ ...prev, comments: [...prev.comments, commentWithAuthor] }));
      setCommentText('');
      setIsAnonymous(false);
    } catch (error) {
      console.error('Comment failed', error);
    }
  };

  if (loading) return <div className="p-8 text-center animate-pulse">Loading post details...</div>;
  if (!post) return <div className="p-8 text-center text-rose-500">Post not found</div>;

  const isUpvoted = post.upvotes?.includes(user?.id);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="card p-6 md:p-8">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold">
            {post.author?.avatar || post.author?.name?.charAt(0) || <User size={20} />}
          </div>
          <div>
            <h3 className="font-bold text-text-primary leading-tight">{post.author?.name || 'Anonymous'}</h3>
            <div className="text-xs text-text-muted flex items-center gap-1">
              Class of '{post.batch?.toString().slice(-2) || 'XX'} • 
              {formatDistanceToNow(new Date(post.createdAt), { addSuffix: true })}
            </div>
          </div>
        </div>

        <h1 className="text-2xl md:text-3xl font-extrabold text-text-primary mb-4">{post.title}</h1>
        
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          <span className="badge bg-indigo-100 text-indigo-700 capitalize">{post.type}</span>
          {post.company && (
            <Link to={`/companies/${post.company._id}`} className="badge bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1">
              <Building2 size={12} /> {post.company.name}
            </Link>
          )}
        </div>

        <div className="prose max-w-none text-text-secondary leading-relaxed mb-8 whitespace-pre-wrap">
          {post.content}
        </div>

        <div className="flex flex-wrap gap-2 mb-6 border-b border-border pb-6">
          {post.tags?.map(tag => (
            <span key={tag} className="text-xs bg-slate-50 text-text-secondary px-2 py-1 rounded border border-border">
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <button 
            onClick={handleUpvote}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              isUpvoted ? 'bg-primary/10 text-primary' : 'bg-slate-50 text-text-secondary hover:bg-slate-100'
            }`}
          >
            <ArrowBigUp size={20} className={isUpvoted ? 'fill-current' : ''} />
            <span>{post.upvoteCount} Upvotes</span>
          </button>
          
          <span className="text-sm text-text-muted">{post.views} views</span>
        </div>
      </div>

      <div className="card p-6">
        <h3 className="font-bold text-lg mb-6">Comments ({post.comments?.length || 0})</h3>
        
        <form onSubmit={submitComment} className="mb-8">
          <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
              {user?.name?.charAt(0)}
            </div>
            <div className="flex-1">
              <textarea
                value={commentText}
                onChange={e => setCommentText(e.target.value)}
                placeholder="Share your thoughts..."
                className="input-field min-h-[80px] resize-none mb-2"
              />
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={isAnonymous} 
                    onChange={e => setIsAnonymous(e.target.checked)} 
                    className="rounded text-primary focus:ring-primary"
                  />
                  Post anonymously
                </label>
                <button type="submit" disabled={!commentText.trim()} className="btn-primary py-1.5 px-4 text-sm flex items-center gap-2">
                  <Send size={14} /> Send
                </button>
              </div>
            </div>
          </div>
        </form>

        <div className="space-y-6">
          {post.comments?.map(comment => (
            <div key={comment._id} className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 text-sm font-semibold">
                {comment.author?.avatar || comment.author?.name?.charAt(0) || <User size={14}/>}
              </div>
              <div>
                <div className="bg-slate-50 px-4 py-3 rounded-2xl rounded-tl-none">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-semibold text-sm">{comment.author?.name || 'Anonymous'}</span>
                  </div>
                  <p className="text-sm text-text-secondary">{comment.content}</p>
                </div>
                <div className="text-xs text-text-muted mt-1 ml-2">
                  {formatDistanceToNow(new Date(comment.createdAt), { addSuffix: true })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PostDetail;
