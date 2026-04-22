import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { createPost } from '../api/posts.api';
import { getCompanies, createCompany } from '../api/companies.api';
import useAuthStore from '../store/authStore';
import { POST_TYPES } from '../utils/constants';

const CreatePost = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');
  const navigate = useNavigate();
  const { user } = useAuthStore();

  const handleCompany = async (companyName) => {
    if (!companyName) return null;
    try {
      const searchRes = await getCompanies({ search: companyName, limit: 1 });
      if (searchRes.companies && searchRes.companies.length > 0) {
        return searchRes.companies[0]._id;
      }
      
      const newComp = await createCompany({ 
        name: companyName,
        description: 'Added by user',
        industry: 'IT'
      });
      return newComp._id;
    } catch (error) {
      console.error('Company creation/search failed', error);
      return null;
    }
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setServerError('');
    try {
      let companyId = null;
      if (data.companyName) {
        companyId = await handleCompany(data.companyName);
      }

      const postData = {
        title: data.title,
        content: data.content,
        type: data.type,
        companyId,
        tags: data.tags,
        batch: Number(data.batch),
        isAnonymous: data.isAnonymous
      };

      const newPost = await createPost(postData);
      navigate(`/posts/${newPost._id}`);
    } catch (error) {
      setServerError(error.response?.data?.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto card p-6 md:p-8">
      <h1 className="text-2xl font-bold mb-6">Share an Experience</h1>
      
      {serverError && (
        <div className="bg-rose-50 text-rose-600 p-3 rounded-lg text-sm mb-6">
          {serverError}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input 
            className="input-field" 
            placeholder="e.g., Google SWE Intern Interview Experience"
            {...register('title', { required: 'Title is required', maxLength: 150 })}
          />
          {errors.title && <p className="text-rose-500 text-xs mt-1">{errors.title.message}</p>}
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Type</label>
            <select className="input-field capitalize" {...register('type', { required: 'Type is required' })}>
              {POST_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>
          <div>
             <label className="block text-sm font-medium mb-1">Batch Year</label>
             <input 
              type="number" 
              className="input-field" 
              defaultValue={user?.batch}
              {...register('batch', { required: 'Batch is required' })}
            />
          </div>
        </div>

        <div>
           <label className="block text-sm font-medium mb-1">Company (Optional)</label>
           <input 
             className="input-field" 
             placeholder="e.g., Google, Amazon, Microsoft"
             {...register('companyName')}
           />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Content</label>
          <textarea 
            className="input-field min-h-[200px]" 
            placeholder="Share the details... (questions asked, resources used, etc)"
            {...register('content', { required: 'Content is required', maxLength: 5000 })}
          ></textarea>
          {errors.content && <p className="text-rose-500 text-xs mt-1">{errors.content.message}</p>}
        </div>

        <div>
           <label className="block text-sm font-medium mb-1">Tags</label>
           <input 
             className="input-field" 
             placeholder="e.g., interview, dsa, frontend (comma separated)"
             {...register('tags')}
           />
        </div>

        <div className="flex items-center justify-between pt-4">
           <label className="flex items-center gap-2 text-sm cursor-pointer">
             <input type="checkbox" className="rounded text-primary focus:ring-primary" {...register('isAnonymous')} />
             Post Anonymously
           </label>
           
           <button type="submit" disabled={loading} className="btn-primary">
             {loading ? 'Posting...' : 'Share Post'}
           </button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
