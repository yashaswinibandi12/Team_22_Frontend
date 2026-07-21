import React, { useEffect, useState } from 'react';
import companyService from '../../services/companyService';
import { Building2, Globe, Phone, Mail, Search, Info, X } from 'lucide-react';
import CompanyLogo from '../../components/CompanyLogo';

const StudentCompanies = () => {
  const [companies, setCompanies] = useState([]);
  const [search, setSearch] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCompanies = async () => {
      try {
        const res = await companyService.getAllCompanies();
        setCompanies(res.data || []);
      } catch (err) {
        console.error('Error fetching companies details:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCompanies();
  }, []);

  if (loading) {
    return (
      <div className="h-96 flex items-center justify-center">
        <div className="w-10 h-10 border-4 border-brand-500/20 border-t-brand-600 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Filter companies
  const filteredCompanies = companies.filter((c) =>
    c.companyName?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      
      {/* Header & Search */}
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">Recruiting Partners</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Discover firms listing jobs and conducting placement rounds in our college.</p>
        </div>
        <div className="relative w-full sm:w-64">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search partners..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500/20"
          />
        </div>
      </div>

      {/* Grid */}
      {filteredCompanies.length === 0 ? (
        <div className="p-12 text-center rounded-3xl border border-dashed border-slate-250 dark:border-slate-800/80 bg-white dark:bg-slate-900/40 text-slate-400 space-y-2">
          <Building2 className="w-10 h-10 mx-auto opacity-40 text-slate-405" />
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">No Companies Found</h3>
          <p className="text-xs max-w-xs mx-auto">There are no partners matching your keyword filter.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <div 
              key={company.id} 
              className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/80 shadow-xs flex flex-col justify-between hover:shadow-md transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <CompanyLogo name={company.companyName} className="w-10 h-10 shrink-0" />
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">{company.companyName}</h3>
                    <p className="text-[10px] text-slate-400 mt-0.5">{company.website || 'No website'}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                  {company.description || 'Global business partner. Active in software solutions, cloud services, and enterprise engineering.'}
                </p>

                <div className="space-y-2 pt-3 border-t border-slate-100 dark:border-slate-800/60 text-[11px] text-slate-650 dark:text-slate-450">
                  <div className="flex items-center">
                    <Globe className="w-4.5 h-4.5 mr-2 text-slate-400" />
                    <a href={company.website} target="_blank" rel="noopener noreferrer" className="hover:underline text-brand-600 dark:text-brand-400 font-medium">
                      Visit Website
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4.5 h-4.5 mr-2 text-slate-400" />
                    <span>{company.email}</span>
                  </div>
                  <div className="flex items-center">
                    <Phone className="w-4.5 h-4.5 mr-2 text-slate-400" />
                    <span>{company.phone || '000-000-0000'}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-850">
                <button
                  onClick={() => setSelectedCompany(company)}
                  className="w-full py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
                >
                  <Info className="w-4.5 h-4.5" />
                  <span>View Details</span>
                </button>
              </div>

            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedCompany && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedCompany(null)}
              className="absolute top-4 right-4 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-850 text-slate-400"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3.5">
              <CompanyLogo name={selectedCompany.companyName} className="w-12 h-12 shrink-0" />
              <div>
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">{selectedCompany.companyName}</h3>
                <p className="text-xs text-slate-400">{selectedCompany.website}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Company Description</h4>
                <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed">
                  {selectedCompany.description || 'Providing software development frameworks, operations management, infrastructure support, and core consulting. Active hiring participant in campus placement cycles since college establishment.'}
                </p>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recruitment Process</h4>
                <ol className="list-decimal pl-4 text-xs text-slate-650 dark:text-slate-350 space-y-1">
                  <li>Online Aptitude & Coding Round</li>
                  <li>Technical Interview I (Data Structures & Algorithmic Problem Solving)</li>
                  <li>Technical Interview II (System Design & Core Projects Evaluation)</li>
                  <li>Human Resources (HR) & Managerial Discussion</li>
                </ol>
              </div>
            </div>

            <button
              onClick={() => setSelectedCompany(null)}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-slate-800 dark:hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition-all"
            >
              Close Details
            </button>
          </div>
        </div>
      )}

    </div>
  );
};

export default StudentCompanies;
