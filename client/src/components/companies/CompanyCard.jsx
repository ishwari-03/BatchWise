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
        <div>
          <h3 className="font-bold text-text-primary group-hover:text-primary transition-colors">{company.name}</h3>
          <p className="text-sm text-text-secondary line-clamp-1">{company.industry}</p>
          <div className="mt-2 text-xs font-medium text-text-muted">
            {company.experienceCount || 0} experiences shared
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CompanyCard;
