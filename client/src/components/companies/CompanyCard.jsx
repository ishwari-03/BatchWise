import React from 'react';
import { Link } from 'react-router-dom';
import { Building2 } from 'lucide-react';

const CompanyCard = ({ company }) => {
  return (
    <Link to={`/companies/${company._id}`} className="card block group hover:border-primary/30">
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center shrink-0 text-xl font-bold text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          {company.logo || company.name.charAt(0)}
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start">
            <h3 className="font-bold text-text-primary group-hover:text-primary transition-colors">{company.name}</h3>
            {company.status === 'upcoming' && (
              <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Upcoming</span>
            )}
            {company.status === 'ongoing' && (
              <span className="bg-blue-100 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-tighter">Ongoing</span>
            )}
          </div>
          <p className="text-sm text-text-secondary line-clamp-1">{company.industry}</p>
          <div className="mt-2 text-xs font-medium text-text-muted flex items-center justify-between">
            <span>{company.experienceCount || 0} experiences share</span>
            {company.visitingDate && (
              <span className="text-[10px]">📅 {new Date(company.visitingDate).toLocaleDateString()}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CompanyCard;
