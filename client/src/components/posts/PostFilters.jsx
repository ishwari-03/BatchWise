import React from 'react';
import usePostStore from '../../store/postStore';
import { Search } from 'lucide-react';
import { POST_TYPES } from '../../utils/constants';

const PostFilters = () => {
  const { filters, setFilter, resetFilters } = usePostStore();

  return (
    <div className="card sticky top-20">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-text-primary">Filters</h3>
        <button onClick={resetFilters} className="text-xs text-primary hover:underline">
          Reset all
        </button>
      </div>

      <div className="space-y-4">
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-2.5 text-text-muted" size={16} />
            <input
              type="text"
              placeholder="Search posts..."
              className="input-field pl-9"
              value={filters.search}
              onChange={(e) => setFilter('search', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-medium text-text-secondary uppercase mb-2">Type</label>
          <div className="flex flex-col gap-2">
            <button
              onClick={() => setFilter('type', '')}
              className={`text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                filters.type === '' ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-slate-50'
              }`}
            >
              All Types
            </button>
            {POST_TYPES.map(type => (
              <button
                key={type}
                onClick={() => setFilter('type', type)}
                className={`text-left px-3 py-1.5 rounded-lg text-sm capitalize transition-colors ${
                  filters.type === type ? 'bg-primary/10 text-primary font-medium' : 'hover:bg-slate-50'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
           <label className="block text-xs font-medium text-text-secondary uppercase mb-2">Batch</label>
           <input
             type="number"
             placeholder="e.g. 2024"
             className="input-field py-1.5 text-sm"
             value={filters.batch}
             onChange={(e) => setFilter('batch', e.target.value)}
           />
        </div>
      </div>
    </div>
  );
};

export default PostFilters;
