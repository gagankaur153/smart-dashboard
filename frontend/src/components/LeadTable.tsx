import type { Lead } from "../types/Lead";

interface Props {
  leads: Lead[];
  loading: boolean;
  viewLead: (id: string) => void;
  startEdit: (lead: Lead) => void;
  deleteLead: (id: string) => void;
}

const statusBadgeClass: Record<Lead["status"], string> = {
  New: "bg-blue-50 text-blue-700 ring-blue-100 dark:bg-blue-950/50 dark:text-blue-200 dark:ring-blue-900",
  Contacted: "bg-amber-50 text-amber-700 ring-amber-100 dark:bg-amber-950/50 dark:text-amber-200 dark:ring-amber-900",
  Qualified: "bg-emerald-50 text-emerald-700 ring-emerald-100 dark:bg-emerald-950/50 dark:text-emerald-200 dark:ring-emerald-900",
  Lost: "bg-rose-50 text-rose-700 ring-rose-100 dark:bg-rose-950/50 dark:text-rose-200 dark:ring-rose-900"
};

const LeadTable = ({ leads, loading, viewLead, startEdit, deleteLead }: Props) => {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition-colors dark:bg-slate-900 dark:ring-slate-800">
      {loading ? (
        <p className="p-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          Loading leads...
        </p>
      ) : leads.length === 0 ? (
        <p className="p-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
          No leads found
        </p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[840px] text-left text-sm">
            <thead className="bg-slate-50 text-xs font-bold uppercase tracking-wide text-slate-500 dark:bg-slate-950 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3.5 md:px-6">Name</th>
                <th className="px-5 py-3.5 md:px-6">Email</th>
                <th className="px-5 py-3.5 md:px-6">Status</th>
                <th className="px-5 py-3.5 md:px-6">Source</th>
                <th className="px-5 py-3.5 md:px-6">Created</th>
                <th className="px-5 py-3.5 text-right md:px-6">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {leads.map((lead) => (
                <tr key={lead._id} className="transition hover:bg-slate-50 dark:hover:bg-slate-800/70">
                  <td className="px-5 py-4 font-semibold text-slate-950 md:px-6 dark:text-white">
                    {lead.name}
                  </td>

                  <td className="px-5 py-4 text-slate-600 md:px-6 dark:text-slate-300">{lead.email}</td>

                  <td className="px-5 py-4 md:px-6">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${statusBadgeClass[lead.status]}`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-slate-600 md:px-6 dark:text-slate-300">{lead.source}</td>

                  <td className="px-5 py-4 text-slate-500 md:px-6 dark:text-slate-400">
                    {new Date(lead.createdAt).toLocaleDateString()}
                  </td>

                  <td className="px-5 py-4 md:px-6">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => viewLead(lead._id)}
                        className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
                      >
                        View
                      </button>

                      <button
                        onClick={() => startEdit(lead)}
                        className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition hover:bg-blue-100 dark:bg-blue-950/50 dark:text-blue-200 dark:hover:bg-blue-900/60"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => deleteLead(lead._id)}
                        className="rounded-lg bg-rose-50 px-3 py-1.5 text-xs font-semibold text-rose-700 transition hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-200 dark:hover:bg-rose-900/60"
                      >
                        Delete
                      </button>
                    </div>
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

export default LeadTable;
