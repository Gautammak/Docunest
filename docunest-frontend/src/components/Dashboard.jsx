import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FileText, Clock, CheckCircle, Archive, TrendingUp, Edit3, Loader } from 'lucide-react';
import { getDocumentDashboardAPI } from '../actions/document/document.action';

const emptyDashboard = {
    stats: {
        total: 0,
        published: 0,
        draft: 0,
        archived: 0,
    },
    recentDocuments: [],
    categories: [],
};

export default function Dashboard() {
    const [dashboard, setDashboard] = useState(emptyDashboard);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const { stats: dashboardStats, recentDocuments, categories } = dashboard;
    useEffect(() => {
        let isMounted = true;
        const loadDashboard = async () => {
            setIsLoading(true);
            setError('');
            const response = await getDocumentDashboardAPI();
            if (!isMounted)
                return;
            if (response.success) {
                setDashboard(response.data || emptyDashboard);
            }
            else {
                setError(response.message || 'Failed to load dashboard');
                toast.error(response.message || 'Failed to load dashboard');
            }
            setIsLoading(false);
        };
        loadDashboard();
        return () => {
            isMounted = false;
        };
    }, []);
    const stats = [
        { label: 'Total Documents', value: dashboardStats.total, icon: FileText, color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/10', iconColor: 'text-emerald-400' },
        { label: 'Published', value: dashboardStats.published, icon: CheckCircle, color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500/10', iconColor: 'text-blue-400' },
        { label: 'Drafts', value: dashboardStats.draft, icon: Edit3, color: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/10', iconColor: 'text-amber-400' },
        { label: 'Archived', value: dashboardStats.archived, icon: Archive, color: 'from-slate-400 to-slate-500', bg: 'bg-slate-500/10', iconColor: 'text-slate-400' },
    ];
    return (<div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Dashboard</h1>
        <p className="text-slate-400 mt-1">Overview of your document management system</p>
      </div>

      {error && (<div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
        {error}
      </div>)}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (<div key={stat.label} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-white/20 transition group">
            <div className="flex items-center justify-between">
              <div className={`p-2.5 rounded-lg ${stat.bg}`}>
                <stat.icon className={`w-5 h-5 ${stat.iconColor}`}/>
              </div>
              <TrendingUp className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition"/>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-bold text-white">{isLoading ? <Loader className="w-7 h-7 animate-spin text-slate-400"/> : stat.value}</p>
              <p className="text-sm text-slate-400 mt-0.5">{stat.label}</p>
            </div>
          </div>))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Documents */}
        <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-xl">
          <div className="p-5 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white">Recent Documents</h2>
          </div>
          <div className="divide-y divide-white/5">
            {isLoading && (<div className="p-8 text-center text-slate-400">
              <span className="inline-flex items-center gap-2"><Loader className="w-4 h-4 animate-spin"/> Loading recent documents...</span>
            </div>)}
            {!isLoading && recentDocuments.map((doc) => (<div key={doc.id} className="p-4 flex items-center gap-4 hover:bg-white/5 transition">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <FileText className="w-4 h-4 text-emerald-400"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{doc.title}</p>
                  <p className="text-xs text-slate-500">{doc.category}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${doc.status === 'published'
                ? 'bg-emerald-500/15 text-emerald-400'
                : doc.status === 'draft'
                    ? 'bg-amber-500/15 text-amber-400'
                    : 'bg-slate-500/15 text-slate-400'}`}>
                  {doc.status}
                </span>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock className="w-3 h-3"/>
                  {new Date(doc.updatedAt).toLocaleDateString()}
                </div>
              </div>))}
            {!isLoading && recentDocuments.length === 0 && (<div className="p-8 text-center text-slate-500">No documents yet</div>)}
          </div>
        </div>

        {/* Categories */}
        <div className="bg-white/5 border border-white/10 rounded-xl">
          <div className="p-5 border-b border-white/10">
            <h2 className="text-lg font-semibold text-white">Categories</h2>
          </div>
          <div className="p-5 space-y-3">
            {isLoading && (<div className="py-4 text-center text-sm text-slate-400">
              <span className="inline-flex items-center gap-2"><Loader className="w-4 h-4 animate-spin"/> Loading categories...</span>
            </div>)}
            {!isLoading && categories.map((item) => {
            return (<div key={item.category} className="flex items-center justify-between">
                  <span className="text-sm text-slate-300">{item.category}</span>
                  <span className="text-xs bg-white/10 text-slate-400 px-2 py-0.5 rounded-full">
                    {item.count}
                  </span>
                </div>);
        })}
            {!isLoading && categories.length === 0 && (<p className="text-slate-500 text-sm text-center py-4">No categories</p>)}
          </div>
        </div>
      </div>
    </div>);
}
