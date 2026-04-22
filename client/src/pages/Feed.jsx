import React, { useEffect, useState } from 'react';
import usePostStore from '../store/postStore';
import { getPosts } from '../api/posts.api';
import PostCard from '../components/posts/PostCard'; // Wait, path is wrong
import PostFilters from '../components/posts/PostFilters'; // Need to create

const Feed = () => {
  const { posts, filters, setPosts } = usePostStore();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      setLoading(true);
      try {
        const data = await getPosts(filters);
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts', error);
      } finally {
        setLoading(false);
      }
    };
    
    // add a simple debounce manually for search if needed later
    const timeout = setTimeout(fetchPosts, 300);
    return () => clearTimeout(timeout);
  }, [filters, setPosts]);

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-64 shrink-0">
        <PostFilters />
      </div>
      
      <div className="flex-1">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-text-primary">Campus Feed</h1>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map(i => (
              <div key={i} className="card h-40 animate-pulse bg-slate-50"></div>
            ))}
          </div>
        ) : posts.length > 0 ? (
          <div>
            {posts.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-surface border border-border rounded-xl">
            <h3 className="text-lg font-medium text-text-primary mb-2">No posts found</h3>
            <p className="text-text-secondary">Try adjusting your filters or share a new experience.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Feed;
