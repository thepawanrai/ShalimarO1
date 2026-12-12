import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { Download, Lock, LogOut, RefreshCw, Search } from 'lucide-react';
import { PROJECTS } from '../shared/projectsData.ts';
import { SeoHead } from '../components/SeoHead.tsx';

interface AdminLead {
  id: string;
  name: string;
  mobile: string;
  email: string | null;
  interestedProject: string;
  propertyType: string;
  configuration: string | null;
  budgetRange: string | null;
  purpose: string;
  preferredContactMethod: string | null;
  preferredVisitDate: string | null;
  preferredVisitTime: string | null;
  message: string | null;
  sourcePage: string;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
  submissionStatus: string;
  createdAt: string;
}

const LEAD_STATUSES = ['New', 'Contacted', 'Visit Scheduled', 'Closed'];

export function AdminLeadsPage() {
  const [token, setToken] = useState<string | null>(null);
  const [requiresSetup, setRequiresSetup] = useState<boolean>(false);
  const [statusLoading, setStatusLoading] = useState<boolean>(true);
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [leads, setLeads] = useState<AdminLead[]>([]);
  const [loadingLeads, setLoadingLeads] = useState(false);
  const [search, setSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [exporting, setExporting] = useState(false);

  useEffect(() => {
    fetch('/api/admin/status')
      .then((r) => r.json())
      .then((d) => {
        setRequiresSetup(Boolean(d.requiresSetup));
      })
      .catch(() => {})
      .finally(() => setStatusLoading(false));
  }, []);

  const fetchLeads = useCallback(async () => {
    if (!token) return;
    setLoadingLeads(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (projectFilter !== 'All') qs.set('project', projectFilter);
      if (statusFilter !== 'All') qs.set('status', statusFilter);
      if (fromDate) qs.set('fromDate', fromDate);
      if (toDate) qs.set('toDate', toDate);

      const res = await fetch(`/api/admin/leads?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setToken(null);
        return;
      }
      const data = await res.json();
      setLeads(data.leads || []);
    } finally {
      setLoadingLeads(false);
    }
  }, [token, search, projectFilter, statusFilter, fromDate, toDate]);

  useEffect(() => {
    if (token) {
      fetchLeads();
    }
  }, [token, fetchLeads]);

  async function handleAuthSubmit(e: FormEvent) {
    e.preventDefault();
    setAuthError(null);
    if (!passcode.trim()) {
      setAuthError('Please enter a passcode.');
      return;
    }

    setAuthSubmitting(true);
    try {
      const endpoint = requiresSetup ? '/api/admin/claim' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcode.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.error || 'Authentication failed.');
        return;
      }
      setToken(data.token);
      setRequiresSetup(false);
      setPasscode('');
    } catch {
      setAuthError('Network error while authenticating.');
    } finally {
      setAuthSubmitting(false);
    }
  }

  async function handleStatusUpdate(id: string, nextStatus: string) {
    if (!token) return;
    const res = await fetch(`/api/admin/leads/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, submissionStatus: nextStatus } : l))
      );
    }
  }

  async function handleCsvExport() {
    if (!token) return;
    setExporting(true);
    try {
      const qs = new URLSearchParams();
      if (search.trim()) qs.set('search', search.trim());
      if (projectFilter !== 'All') qs.set('project', projectFilter);
      if (statusFilter !== 'All') qs.set('status', statusFilter);
      if (fromDate) qs.set('fromDate', fromDate);
      if (toDate) qs.set('toDate', toDate);

      const res = await fetch(`/api/admin/leads/export.csv?${qs.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) return;
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `shalimar-oneworld-leads-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } finally {
      setExporting(false);
    }
  }

  return (
    <main className="py-14 lg:py-20 bg-[#FAF8F3] min-h-[75vh]">
      <SeoHead
        title="Lead Desk | Shalimar OneWorld Lucknow"
        description="Authorised lead management and CSV export console for Shalimar OneWorld enquiries."
      />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {statusLoading ? (
          <div className="p-10 text-center text-sm text-[#555960]">
            Checking lead workspace status...
          </div>
        ) : !token ? (
          <div className="max-w-md mx-auto bg-white border border-[#E5DEC9] rounded-2xl p-8">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
              <Lock className="w-4 h-4" aria-hidden="true" />
              <span>Protected Lead Management</span>
            </div>

            <h1 className="mt-3 font-serif text-2xl font-medium text-[#2C2E35]">
              {requiresSetup
                ? 'Set Up Admin Passcode'
                : 'Enquiry Desk Sign-In'}
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#555960]">
              {requiresSetup
                ? 'No server ADMIN_PASSCODE secret is currently set. Create an initial passcode (minimum 8 characters) to lock this lead desk.'
                : 'Enter the authorised Shalimar OneWorld Lead Desk passcode to inspect enquiries and export CSV records.'}
            </p>

            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="admin-passcode-input"
                  className="block text-xs font-medium text-[#2C2E35] mb-1.5"
                >
                  {requiresSetup ? 'New Admin Passcode (min 8 chars)' : 'Admin Passcode'}
                </label>
                <input
                  id="admin-passcode-input"
                  type="password"
                  required
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full rounded-xl border border-[#E5DEC9] bg-white px-3.5 py-2.5 text-sm text-[#2C2E35] focus:border-[#BB9632] focus:outline-none"
                />
              </div>

              {authError && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                disabled={authSubmitting}
                className="w-full py-2.5 text-xs font-semibold uppercase tracking-wider text-white bg-[#BB9632] hover:bg-[#9E7D24] disabled:opacity-60 rounded-full transition-colors"
              >
                {authSubmitting
                  ? 'Verifying...'
                  : requiresSetup
                    ? 'Claim Admin Access'
                    : 'Sign In'}
              </button>
            </form>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#E5DEC9]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#766842]">
                  Shalimar OneWorld · Lead Desk
                </p>
                <h1 className="mt-1 font-serif text-3xl font-medium text-[#2C2E35]">
                  Enquiries &amp; Site Visit Requests ({leads.length})
                </h1>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={fetchLeads}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#2C2E35] bg-white border border-[#E5DEC9] rounded-full hover:border-[#BB9632]"
                >
                  <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Refresh</span>
                </button>
                <button
                  type="button"
                  onClick={handleCsvExport}
                  disabled={exporting}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#BB9632] hover:bg-[#9E7D24] rounded-full transition-colors"
                >
                  <Download className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{exporting ? 'Exporting...' : 'Export CSV'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setToken(null)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#555960] bg-[#E5DEC9]/60 hover:bg-[#E5DEC9] rounded-full"
                >
                  <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="p-4 bg-white border border-[#E5DEC9] rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-[#555960] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, phone, ID..."
                  className="w-full pl-9 pr-3 py-2 text-xs border border-[#E5DEC9] rounded-full focus:border-[#BB9632] focus:outline-none"
                />
              </div>

              <select
                value={projectFilter}
                onChange={(e) => setProjectFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-[#E5DEC9] rounded-full bg-white focus:border-[#BB9632] focus:outline-none"
              >
                <option value="All">All Projects</option>
                <option value="Shalimar OneWorld Township (General)">
                  Township General
                </option>
                {PROJECTS.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="py-2 px-3 text-xs border border-[#E5DEC9] rounded-full bg-white focus:border-[#BB9632] focus:outline-none"
              >
                <option value="All">All Statuses</option>
                {LEAD_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>

              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                aria-label="From date"
                className="py-2 px-3 text-xs border border-[#E5DEC9] rounded-full focus:border-[#BB9632] focus:outline-none"
              />
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                aria-label="To date"
                className="py-2 px-3 text-xs border border-[#E5DEC9] rounded-full focus:border-[#BB9632] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="bg-white border border-[#E5DEC9] rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#F6F2E7] border-b border-[#E5DEC9] text-[#555960]">
                      <th className="p-3.5 font-semibold">Lead &amp; Date</th>
                      <th className="p-3.5 font-semibold">Contact</th>
                      <th className="p-3.5 font-semibold">Project &amp; Config</th>
                      <th className="p-3.5 font-semibold">Purpose / Visit</th>
                      <th className="p-3.5 font-semibold">Attribution</th>
                      <th className="p-3.5 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5DEC9]">
                    {loadingLeads ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#555960]">
                          Loading enquiries...
                        </td>
                      </tr>
                    ) : leads.length === 0 ? (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-[#555960]">
                          No enquiries match the selected filters.
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr key={lead.id} className="align-top">
                          <td className="p-3.5 whitespace-nowrap">
                            <div className="font-mono font-medium text-[#2C2E35] tabular-nums">
                              {lead.id}
                            </div>
                            <div className="text-[#555960] mt-0.5 tabular-nums">
                              {new Date(lead.createdAt).toLocaleString()}
                            </div>
                          </td>
                          <td className="p-3.5">
                            <div className="font-medium text-[#2C2E35]">
                              {lead.name}
                            </div>
                            <div className="text-[#766842] font-medium tabular-nums mt-0.5">
                              {lead.mobile}
                            </div>
                            {lead.email && (
                              <div className="text-[#555960] mt-0.5">
                                {lead.email}
                              </div>
                            )}
                          </td>
                          <td className="p-3.5">
                            <div className="font-medium text-[#2C2E35]">
                              {lead.interestedProject}
                            </div>
                            <div className="text-[#555960] mt-0.5">
                              {lead.propertyType}
                              {lead.configuration ? ` · ${lead.configuration}` : ''}
                            </div>
                            {lead.budgetRange && (
                              <div className="text-[#555960] mt-0.5">
                                Pref: {lead.budgetRange}
                              </div>
                            )}
                          </td>
                          <td className="p-3.5">
                            <div className="text-[#2C2E35]">{lead.purpose}</div>
                            {lead.preferredVisitDate && (
                              <div className="text-[#766842] font-medium mt-0.5">
                                Visit: {lead.preferredVisitDate}{' '}
                                {lead.preferredVisitTime || ''}
                              </div>
                            )}
                            {lead.message && (
                              <div className="text-[#555960] mt-1 max-w-xs line-clamp-2">
                                {lead.message}
                              </div>
                            )}
                          </td>
                          <td className="p-3.5 text-[#555960]">
                            <div>{lead.sourcePage}</div>
                            {lead.utmSource && (
                              <div className="mt-0.5 font-mono text-[11px]">
                                {lead.utmSource}
                                {lead.utmCampaign ? ` / ${lead.utmCampaign}` : ''}
                              </div>
                            )}
                          </td>
                          <td className="p-3.5">
                            <select
                              value={lead.submissionStatus}
                              onChange={(e) =>
                                handleStatusUpdate(lead.id, e.target.value)
                              }
                              aria-label={`Status for ${lead.name}`}
                              className="py-1.5 px-2.5 border border-[#E5DEC9] rounded-full bg-[#FAF8F3] text-xs font-medium text-[#2C2E35]"
                            >
                              {LEAD_STATUSES.map((st) => (
                                <option key={st} value={st}>
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
