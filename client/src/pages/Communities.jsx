import React, { useState, useEffect } from 'react';
import { getCommunities, joinCommunity, leaveCommunity } from '../api/communities.api';
import { Users, Search, Plus, MapPin, CheckCircle2 } from 'lucide-react';
import useAuthStore from '../store/authStore';

const Communities = () => {
  const { user } = useAuthStore();
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchCommunities();
  }, []);

  const fetchCommunities = async () => {
    setLoading(true);
    try {
      const data = await getCommunities();
      setCommunities(data || []);
    } catch (error) {
      console.error('Error fetching communities:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleJoinLeave = async (communityId, isJoined) => {
    try {
      if (isJoined) {
        await leaveCommunity(communityId);
      } else {
        await joinCommunity(communityId);
      }
      fetchCommunities(); // Refresh list
    } catch (error) {
      console.error('Error joining/leaving community:', error);
    }
  };

  const filteredCommunities = communities.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-text-primary mb-2">Communities</h1>
          <p className="text-text-secondary">Join fellow students and alumni from your college and branch.</p>
        </div>
        
        <div className="relative group max-w-md w-full">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted group-focus-within:text-primary transition-colors" size={20} />
          <input 
            type="text" 
            placeholder="Search communities..."
            className="w-full bg-white border border-border rounded-2xl py-3 pl-12 pr-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="h-64 bg-slate-50 animate-pulse rounded-2xl border border-border" />
          ))}
        </div>
      ) : filteredCommunities.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCommunities.map((community) => {
            const isJoined = community.members?.includes(user?.id || user?._id);
            return (
              <div key={community._id} className="card group hover:scale-[1.02] transition-all duration-300 overflow-hidden flex flex-col">
                <div className="h-24 bg-gradient-to-r from-primary/10 to-accent/10 relative">
                  <div className="absolute -bottom-6 left-6 w-16 h-16 rounded-2xl bg-white shadow-lg flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                    <Users size={32} />
                  </div>
                </div>
                
                <div className="p-6 pt-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-text-primary">{community.name}</h3>
                    <div className="flex items-center gap-1 text-sm bg-slate-100 px-2 py-1 rounded-lg text-text-secondary font-medium">
                      <Users size={14} />
                      {community.members?.length || 0}
                    </div>
                  </div>
                  
                  <p className="text-text-secondary text-sm line-clamp-2 mb-6 flex-1">
                    {community.description}
                  </p>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <button 
                      onClick={() => handleJoinLeave(community._id, isJoined)}
                      className={`px-6 py-2 rounded-xl text-sm font-bold transition-all shadow-sm flex items-center gap-2 ${
                        isJoined 
                          ? 'bg-slate-100 text-text-primary hover:bg-slate-200' 
                          : 'bg-primary text-white hover:bg-primary/90 hover:shadow-primary/20'
                      }`}
                    >
                      {isJoined ? (
                        <>
                          <CheckCircle2 size={16} /> Joined
                        </>
                      ) : (
                        <>
                          <Plus size={16} /> Join
                        </>
                      )}
                    </button>
                    {!isJoined && (
                      <span className="text-text-muted text-xs font-medium">Public Community</span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 card bg-slate-50/50 border-dashed">
          <Users size={48} className="mx-auto text-slate-300 mb-4" />
          <h3 className="text-xl font-bold text-text-primary mb-2">No communities found</h3>
          <p className="text-text-secondary">Try searching for something else or check back later.</p>
        </div>
      )}
    </div>
  );
};

export default Communities;
