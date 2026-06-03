import { create } from 'zustand';

const usePostStore = create((set) => ({
  posts: [],
  filters: {
    type: '',
    company: '',
    tag: '',
    search: '',
    batch: '',
    page: 1,
    limit: 10
  },
  totalPages: 1,
  currentPage: 1,

  setPosts: (data) => set({ 
    posts: data.posts, 
    totalPages: data.totalPages,
    currentPage: data.currentPage
  }),

  upvotePost: (postId, userId) => set((state) => ({
    posts: state.posts.map(p => {
      if (p._id === postId) {
        const alreadyUpvoted = p.upvotes?.includes(userId);
        const upvotes = alreadyUpvoted 
          ? p.upvotes.filter(uid => uid !== userId) 
          : [...(p.upvotes || []), userId];
        return {
          ...p,
          upvotes,
          upvoteCount: alreadyUpvoted ? p.upvoteCount - 1 : p.upvoteCount + 1
        };
      }
      return p;
    })
  })),
  
  setFilter: (key, value) => set((state) => ({
    filters: { ...state.filters, [key]: value, page: 1 }
  })),

  setPage: (page) => set((state) => ({
    filters: { ...state.filters, page }
  })),

  resetFilters: () => set({
    filters: {
      type: '',
      company: '',
      tag: '',
      search: '',
      batch: '',
      page: 1,
      limit: 10
    }
  })
}));

export default usePostStore;
