import React, { useState, useEffect } from 'react';
import { getCompanies, updateCompany, createCompany } from '../api/companies.api';
import { getStudents, updatePlacement } from '../api/auth.api';
import useAuthStore from '../store/authStore';
import { Building2, Users, Calendar, Plus, Check, Search, TrendingUp, Info } from 'lucide-react';
import { toast } from 'react-hot-toast';

const TPODashboard = () => {
  const { user } = useAuthStore();
  const [companies, setCompanies] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('companies');
  const [showAddCompany, setShowAddCompany] = useState(false);
  
  // States for new/edit company
  const [companyForm, setCompanyForm] = useState({
    name: '',
    industry: '',
    status: 'upcoming',
    visitingDate: '',
    description: ''
  });

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [companiesData, studentsData] = await Promise.all([
          getCompanies({}),
          getStudents()
        ]);
        setCompanies(companiesData.companies);
        setStudents(studentsData);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleCreateCompany = async (e) => {
    e.preventDefault();
    try {
      const res = await createCompany({
        ...companyForm,
        rolesOffered: ['Full Stack Developer', 'Software Engineer'] // Default for now
      });
      setCompanies([res, ...companies]);
      setShowAddCompany(false);
      toast.success('Company added successfully!');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add company');
    }
  };

  const handleMarkPlaced = async (studentId, companyId, packageLpa) => {
    try {
      await updatePlacement(studentId, {
        isPlaced: true,
        companyId,
        packageLpa
      });
      setStudents(students.map(s => s._id === studentId ? { ...s, isPlaced: true, package: packageLpa } : s));
      toast.success('Student marked as placed!');
    } catch (error) {
      toast.error('Failed to update status');
    }
  };

  if (user?.role !== 'tpo' && user?.role !== 'admin') {
    return <div className="text-center py-20">Access Denied</div>;
  }

  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">TPO Dashboard</h1>
          <p className="text-text-secondary mt-1">Manage campus drives and placement statistics for {user.college}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => {
              setActiveTab('companies');
              setShowAddCompany(true);
            }} 
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={18} /> Add Company
          </button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Students', value: students.length, icon: Users, color: 'bg-blue-50 text-blue-600' },
          { label: 'Placed', value: students.filter(s => s.isPlaced).length, icon: Check, color: 'bg-emerald-50 text-emerald-600' },
          { label: 'Placement %', value: students.length ? Math.round((students.filter(s => s.isPlaced).length / students.length) * 100) + '%' : '0%', icon: TrendingUp, color: 'bg-indigo-50 text-indigo-600' },
          { label: 'Drives Ongoing', value: companies.filter(c => c.status === 'upcoming').length, icon: Building2, color: 'bg-amber-50 text-amber-600' },
        ].map((stat, i) => (
          <div key={i} className="card p-6 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <div className="text-sm font-medium text-text-muted">{stat.label}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex border-b border-border mb-8">
        <button 
          onClick={() => setActiveTab('companies')}
          className={`pb-4 px-6 font-bold text-sm transition-all border-b-2 ${activeTab === 'companies' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
        >
          Campus Drives
        </button>
        <button 
          onClick={() => setActiveTab('students')}
          className={`pb-4 px-6 font-bold text-sm transition-all border-b-2 ${activeTab === 'students' ? 'border-primary text-primary' : 'border-transparent text-text-secondary hover:text-text-primary'}`}
        >
          Student Placements
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20">Loading dashboard...</div>
      ) : activeTab === 'companies' ? (
        <div className="space-y-4">
          {showAddCompany && (
            <div className="card p-6 border-2 border-primary/20 bg-primary/5 mb-8">
              <h3 className="font-bold mb-4">Add Upcoming Company</h3>
              <form onSubmit={handleCreateCompany} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Company Name" 
                  className="input-field"
                  value={companyForm.name}
                  onChange={e => setCompanyForm({...companyForm, name: e.target.value})}
                  required
                />
                <input 
                  type="text" 
                  placeholder="Industry" 
                  className="input-field"
                  value={companyForm.industry}
                  onChange={e => setCompanyForm({...companyForm, industry: e.target.value})}
                />
                <select 
                   className="input-field"
                   value={companyForm.status}
                   onChange={e => setCompanyForm({...companyForm, status: e.target.value})}
                >
                  <option value="upcoming">Upcoming</option>
                  <option value="ongoing">Ongoing</option>
                  <option value="visited">Visited</option>
                </select>
                <input 
                  type="date" 
                  className="input-field"
                  value={companyForm.visitingDate}
                  onChange={e => setCompanyForm({...companyForm, visitingDate: e.target.value})}
                />
                <div className="md:col-span-2">
                  <textarea 
                    placeholder="Brief description or requirements" 
                    className="input-field h-24"
                    value={companyForm.description}
                    onChange={e => setCompanyForm({...companyForm, description: e.target.value})}
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className="btn-primary">Save Company</button>
                  <button type="button" onClick={() => setShowAddCompany(false)} className="bg-slate-200 text-slate-700 px-4 py-2 rounded-xl font-bold">Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {companies.map(company => (
              <div key={company._id} className="card p-5 hover:border-primary/30 transition-all">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center font-bold text-primary">
                    {company.logo || company.name.charAt(0)}
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                    company.status === 'upcoming' ? 'bg-amber-100 text-amber-700' : 
                    company.status === 'ongoing' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'
                  }`}>
                    {company.status}
                  </span>
                </div>
                <h3 className="font-bold text-lg mb-1">{company.name}</h3>
                <p className="text-sm text-text-secondary mb-4 line-clamp-2">{company.description}</p>
                <div className="flex items-center gap-2 text-xs text-text-muted font-medium pt-4 border-t border-border mt-auto">
                    <Calendar size={14} />
                    {company.visitingDate ? new Date(company.visitingDate).toLocaleDateString() : 'TBD'}
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-border">
                <th className="px-6 py-4 text-xs font-bold uppercase text-text-muted">Student</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-text-muted">Branch</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-text-muted">Status</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-text-muted">Placement Details</th>
                <th className="px-6 py-4 text-xs font-bold uppercase text-text-muted">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {students.map(student => (
                <tr key={student._id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-bold text-text-primary">{student.name}</div>
                    <div className="text-xs text-text-muted">{student.email}</div>
                  </td>
                  <td className="px-6 py-4 text-sm text-text-secondary">{student.branch}</td>
                  <td className="px-6 py-4">
                    {student.isPlaced ? (
                      <span className="bg-emerald-100 text-emerald-700 px-2 py-1 rounded text-xs font-bold">Placed</span>
                    ) : (
                      <span className="bg-slate-100 text-slate-600 px-2 py-1 rounded text-xs font-bold">Unplaced</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {student.isPlaced ? (
                      <div>
                        <div className="font-medium">{student.placedAt?.name || 'TBA'}</div>
                        <div className="text-xs text-text-muted">{student.package} LPA</div>
                      </div>
                    ) : '-'}
                  </td>
                  <td className="px-6 py-4">
                    {!student.isPlaced ? (
                      <button 
                        onClick={() => {
                          const pack = prompt('Enter Package (LPA):');
                          const comp = prompt('Select Company Name:');
                          const companyObj = companies.find(c => c.name.toLowerCase() === comp?.toLowerCase());
                          if (pack && companyObj) {
                            handleMarkPlaced(student._id, companyObj._id, pack);
                          } else {
                            toast.error('Company not found. Add it first.');
                          }
                        }}
                        className="text-primary text-sm font-bold hover:underline"
                      >
                        Mark Placed
                      </button>
                    ) : (
                       <button className="text-slate-400 text-sm font-bold cursor-default">Updated</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default TPODashboard;
