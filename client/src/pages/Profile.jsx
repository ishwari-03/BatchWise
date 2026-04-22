import React, { useState, useEffect } from 'react';
import useAuthStore from '../store/authStore';
import { getPosts, getUserComments } from '../api/posts.api'; 
import { updateProfile } from '../api/auth.api';
import { Settings, Award, MessageSquare, BookOpen, X, Check, Loader2, ArrowRight } from 'lucide-react';
import PostCard from '../components/posts/PostCard';
import { Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';

const Profile = () => {
  const { user, setUser } = useAuthStore();
  const [activeTab, setActiveTab] = useState('posts');
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    bio: user?.bio || '',
    branch: user?.branch || '',
    batch: user?.batch || ''
  });
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (user) {
      setEditForm({
        bio: user.bio || '',
        branch: user.branch || '',
        batch: user.batch || ''
      });
    }
    const fetchData = async () => {
      setLoading(true);
      try {
        const [postsData, commentsData] = await Promise.all([
          getPosts({}),
          getUserComments()
        ]);
        
        const userPosts = postsData.posts.filter(p => p.author?._id === user?.id || p.author?._id === user?._id);
        setPosts(userPosts);
        setComments(commentsData);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdating(true);
    try {
      const updatedUser = await updateProfile(editForm);
      setUser(updatedUser.data);
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error) {
      console.error(error);
      toast.error('Failed to update profile');
    } finally {
      setUpdating(false);
    }
  };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="card p-6 md:p-8 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full -mr-16 -mt-16 z-0"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-md
            bg-gradient-to-br from-primary to-accent">
            {user.avatar || user.name?.charAt(0)}
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-3xl font-bold text-text-primary mb-1">{user.name}</h1>
            
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4 mt-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Branch</label>
                    <input 
                      type="text" 
                      className="w-full bg-slate-50 border border-border rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                      value={editForm.branch}
                      onChange={(e) => setEditForm({...editForm, branch: e.target.value})}
                      placeholder="e.g. Computer Science"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Batch (Year)</label>
                    <input 
                      type="number" 
                      className="w-full bg-slate-50 border border-border rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                      value={editForm.batch}
                      onChange={(e) => setEditForm({...editForm, batch: e.target.value})}
                      placeholder="e.g. 2025"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-text-muted uppercase mb-1">Bio</label>
                  <textarea 
                    className="w-full bg-slate-50 border border-border rounded-xl py-2 px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none h-20 resize-none"
                    value={editForm.bio}
                    onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                    placeholder="Tell us about yourself..."
                  />
                </div>
                <div className="flex items-center gap-2 pt-2">
                  <button 
                    type="submit" 
                    disabled={updating}
                    className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-primary/90 disabled:opacity-50"
                  >
                    {updating ? <Loader2 className="animate-spin" size={16} /> : <Check size={16} />} 
                    Save Changes
                  </button>
                  <button 
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="bg-slate-100 text-text-primary px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 hover:bg-slate-200"
                  >
                    <X size={16} /> Cancel
                  </button>
                </div>
              </form>
            ) : (
              <>
                <p className="text-text-secondary mb-4 flex flex-col md:flex-row md:items-center gap-1 md:gap-3 justify-center md:justify-start">
                  <span>{user.college}</span>
                  <span className="hidden md:inline">•</span>
                  <span>{user.branch || 'Branch'}</span>
                  <span className="hidden md:inline">•</span>
                  <span>Class of '{user.batch?.toString().slice(-2) || 'XX'}</span>
                </p>
                
                <p className="text-text-primary max-w-lg mb-6 mx-auto md:mx-0 whitespace-pre-wrap">
                  {user.bio || 'Passionate student exploring tech and sharing learning experiences along the way.'}
                </p>

                <div className="flex items-center justify-center md:justify-start gap-6">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-500 flex items-center justify-center">
                      <Award size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted font-medium uppercase tracking-wider">Karma</div>
                      <div className="font-bold text-lg">{user.karma || 0}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-500 flex items-center justify-center">
                      <BookOpen size={20} />
                    </div>
                    <div>
                      <div className="text-sm text-text-muted font-medium uppercase tracking-wider">Posts</div>
                      <div className="font-bold text-lg">{posts.length}</div>
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {!isEditing && (
            <button 
              onClick={() => setIsEditing(true)}
              className="btn-secondary flex items-center gap-2 shrink-0 self-start md:self-center"
            >
              <Settings size={16} /> Edit Profile
            </button>
          )}
        </div>
      </div>

      <div>
        <div className="flex border-b border-border mb-6">
          <button 
            className={`pb-3 px-4 font-medium text-sm transition-colors border-b-2 ${activeTab === 'posts' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
            onClick={() => setActiveTab('posts')}
          >
            My Posts
          </button>
          <button 
            className={`pb-3 px-4 font-medium text-sm transition-colors border-b-2 ${activeTab === 'comments' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
            onClick={() => setActiveTab('comments')}
          >
            My Comments ({comments.length})
          </button>
        </div>

        <div>
          {loading ? (
             <div className="space-y-4">
               {[1, 2].map(i => <div key={i} className="h-40 bg-slate-50 animate-pulse rounded-xl" />)}
             </div>
          ) : activeTab === 'posts' ? (
            posts.length > 0 ? (
              <div className="space-y-4">
                {posts.map(post => <PostCard key={post._id} post={post} />)}
              </div>
            ) : (
              <div className="text-center py-12 card text-text-secondary">
                You haven't shared any posts yet.
              </div>
            )
          ) : (
            comments.length > 0 ? (
              <div className="space-y-3">
                {comments.map(comment => (
                  <div key={comment._id} className="card p-4 hover:border-primary/30 transition-colors">
                    <p className="text-text-primary text-sm mb-3">"{comment.content}"</p>
                    <div className="flex items-center justify-between">
                      <div className="text-xs text-text-muted">
                        on <span className="font-medium text-text-secondary">{comment.post?.title || 'a post'}</span>
                      </div>
                      <Link 
                        to={`/posts/${comment.post?._id}`} 
                        className="text-xs font-bold text-primary flex items-center gap-1 hover:underline"
                      >
                        View Post <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 card text-text-secondary flex flex-col items-center">
                <MessageSquare className="mb-4 text-slate-300" size={48} />
                <h3 className="text-lg font-medium text-text-primary mb-2">No comments yet</h3>
                <p>Your recent comments will appear here.</p>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
