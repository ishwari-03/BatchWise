import React, { useState, useEffect } from 'react';
import { getCompanies } from '../api/companies.api';
import { getPosts } from '../api/posts.api';
import CompanyCard from '../components/companies/CompanyCard';
import PostCard from '../components/posts/PostCard';
import { Search } from 'lucide-react';

const Explore = () => {
  const [tab, setTab] = useState('companies'); // 'companies' | 'posts'
  const [search, setSearch] = useState('');
  const [companies, setCompanies] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (tab === 'companies') {
          const res = await getCompanies({ search });
          setCompanies(res.companies);
        } else {
          const res = await getPosts({ search });
          setPosts(res.posts);
        }
      } catch (error) {
        console.error('Fetch error', error);
      } finally {
        setLoading(false);
      }
    };
    
    // simple debounce
    const timeout = setTimeout(fetchData, 300);
    return () => clearTimeout(timeout);
  }, [search, tab]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row items-center gap-4 justify-between bg-surface p-4 rounded-xl border border-border">
        <div className="flex bg-slate-100 p-1 rounded-lg w-full md:w-auto">
          <button 
            className={`flex-1 md:w-32 py-1.5 text-sm font-medium rounded-md transition-colors ${tab === 'companies' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            onClick={() => setTab('companies')}
          >
            Companies
          </button>
          <button 
            className={`flex-1 md:w-32 py-1.5 text-sm font-medium rounded-md transition-colors ${tab === 'posts' ? 'bg-white shadow-sm text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            onClick={() => setTab('posts')}
          >
            Posts
          </button>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 text-text-muted" size={18} />
          <input 
            type="text" 
            placeholder={`Search ${tab}...`} 
            className="input-field pl-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="flex gap-6">
        <div className="flex-1">
          {loading ? (
             <div className="grid sm:grid-cols-2 gap-4">
               {[1, 2, 3, 4].map(i => <div key={i} className="h-24 bg-slate-50 animate-pulse rounded-xl" />)}
             </div>
          ) : tab === 'companies' ? (
            companies.length > 0 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                {companies.map(c => <CompanyCard key={c._id} company={c} />)}
              </div>
            ) : <div className="text-center py-10 text-text-secondary">No companies found</div>
          ) : (
            posts.length > 0 ? (
              <div className="space-y-4">
                {posts.map(p => <PostCard key={p._id} post={p} />)}
              </div>
            ) : <div className="text-center py-10 text-text-secondary">No posts found</div>
          )}
        </div>

        <div className="hidden lg:block w-64 shrink-0">
          <div className="card">
            <h3 className="font-bold text-sm text-text-primary uppercase tracking-wider mb-4">Popular Tags</h3>
            <div className="flex flex-wrap gap-2">
              {['placement', 'interview', 'internship', 'tips', 'dsa', 'system-design', 'resume'].map(t => (
                <span key={t} className="badge bg-slate-50 text-slate-600 border border-slate-100 hover:bg-slate-100 cursor-pointer">
                  #{t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explore;
