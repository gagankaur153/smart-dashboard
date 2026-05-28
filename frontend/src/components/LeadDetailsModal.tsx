import type { Lead } from "../types/Lead";

interface Props {
  isOpen: boolean;
  lead: Lead | null;
  loading: boolean;
  onClose: () => void;
}

const detailClass =
  "rounded-lg bg-slate-50 px-4 py-3 ring-1 ring-inset ring-slate-200 dark:bg-slate-950 dark:ring-slate-700";

const LeadDetailsModal = ({ isOpen, lead, loading, onClose }: Props) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Lead Details
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
              {lead?.name || "Loading lead"}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold leading-none text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            x
          </button>
        </div>

        {loading ? (
          <p className="py-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            Loading lead details...
          </p>
        ) : lead ? (
          <div className="grid grid-cols-1 gap-3">
            <div className={detailClass}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Name
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                {lead.name}
              </p>
            </div>

            <div className={detailClass}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Email
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                {lead.email}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className={detailClass}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Status
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {lead.status}
                </p>
              </div>

              <div className={detailClass}>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Source
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                  {lead.source}
                </p>
              </div>
            </div>

            <div className={detailClass}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Created
              </p>
              <p className="mt-1 text-sm font-semibold text-slate-950 dark:text-white">
                {new Date(lead.createdAt).toLocaleString()}
              </p>
            </div>
          </div>
        ) : (
          <p className="py-8 text-center text-sm font-medium text-slate-500 dark:text-slate-400">
            Lead details not found
          </p>
        )}
      </div>
    </div>
  );
};

export default LeadDetailsModal;
