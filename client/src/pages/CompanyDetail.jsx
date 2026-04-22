import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCompanyById } from '../api/companies.api';
import PostCard from '../components/posts/PostCard';

const CompanyDetail = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompany = async () => {
      try {
        const data = await getCompanyById(id);
        setCompany(data);
      } catch (error) {
        console.error('Failed to load company', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCompany();
  }, [id]);

  if (loading) return <div className="p-8 text-center animate-pulse">Loading company...</div>;
  if (!company) return <div className="p-8 text-center text-rose-500">Company not found</div>;

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="card p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-bl-full -mr-16 -mt-16 z-0"></div>
        
        <div className="w-24 h-24 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-4xl font-bold text-primary z-10 shadow-sm relative">
          {company.logo || company.name.charAt(0)}
        </div>
        
        <div className="flex-1 text-center md:text-left z-10">
          <h1 className="text-3xl font-bold text-text-primary mb-2">{company.name}</h1>
          <p className="text-text-secondary mb-4 max-w-2xl">{company.description}</p>
          
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 mb-6">
            <span className="badge bg-indigo-50 text-indigo-700">{company.industry || 'IT'}</span>
            {company.rolesOffered?.map(role => (
              <span key={role} className="badge bg-slate-100 text-slate-700">{role}</span>
            ))}
          </div>
        </div>

        <div className="z-10 w-full md:w-auto">
          <Link to="/posts/new" className="btn-primary w-full md:w-auto whitespace-nowrap block text-center">
            Share Experience
          </Link>
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold">Recent Experiences</h2>
          <span className="text-sm text-text-muted">{company.experienceCount || 0} total</span>
        </div>
        
        {company.recentExperiences?.length > 0 ? (
          <div className="space-y-4">
            {company.recentExperiences.map(post => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 card">
            <h3 className="font-medium text-lg mb-2">No experiences shared yet</h3>
            <p className="text-text-secondary mb-4">Be the first to share your interview or work experience at {company.name}.</p>
            <Link to="/posts/new" className="btn-secondary inline-block">Share Now</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyDetail;
