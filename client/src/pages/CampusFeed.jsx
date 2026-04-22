import React, { useEffect, useState } from 'react';
import usePostStore from '../store/postStore';
import { getPosts } from '../api/posts.api';
import useAuthStore from '../store/authStore';
import PostCard from '../components/posts/PostCard';
import { MapPin, Info } from 'lucide-react';

const CampusFeed = () => {
  const { user } = useAuthStore();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCampusPosts = async () => {
      if (!user?.college) return;
      setLoading(true);
      try {
        const data = await getPosts({ college: user.college });
        setPosts(data.posts);
      } catch (error) {
        console.error('Failed to fetch campus posts', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCampusPosts();
  }, [user]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border border-primary/20 rounded-2xl p-6 md:p-8 flex items-center gap-6">
        <div className="w-16 h-16 rounded-2xl bg-white shadow-md flex items-center justify-center text-primary shrink-0">
          <MapPin size={32} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-text-primary mb-1">{user?.college || 'My Campus'}</h1>
          <p className="text-text-secondary flex items-center gap-1.5 text-sm font-medium">
            <Info size={14} /> Only members from your college can see and post here.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="card h-48 animate-pulse bg-slate-50"></div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div>
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 card border-dashed">
            <h3 className="text-xl font-bold text-text-primary mb-2">No campus posts yet</h3>
            <p className="text-text-secondary mb-6">Be the first one from your college to share an experience!</p>
            <button className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:shadow-lg transition-all">
              Post Something
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CampusFeed;
