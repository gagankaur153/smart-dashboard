import type { Lead } from "../types/Lead";

interface Props {
  isOpen: boolean;
  editId: string | null;
  name: string;
  setName: React.Dispatch<React.SetStateAction<string>>;
  email: string;
  setEmail: React.Dispatch<React.SetStateAction<string>>;
  status: Lead["status"];
  setStatus: React.Dispatch<React.SetStateAction<Lead["status"]>>;
  source: Lead["source"];
  setSource: React.Dispatch<React.SetStateAction<Lead["source"]>>;
  submitLead: (e: React.FormEvent) => void;
  resetForm: () => void;
  onClose: () => void;
}

const inputClass =
  "mt-2 h-11 w-full rounded-lg bg-slate-50 px-4 text-sm text-slate-900 outline-none ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 hover:bg-white focus:bg-white focus:ring-2 focus:ring-blue-500 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-700 dark:placeholder:text-slate-500 dark:hover:bg-slate-900 dark:focus:bg-slate-900";

const LeadModal = ({
  isOpen,
  editId,
  name,
  setName,
  email,
  setEmail,
  status,
  setStatus,
  source,
  setSource,
  submitLead,
  resetForm,
  onClose
}: Props) => {
  if (!isOpen) return null;

  const closeModal = () => {
    resetForm();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-slate-900">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-blue-600">
              Lead Details
            </p>
            <h2 className="mt-2 text-2xl font-bold text-slate-950 dark:text-white">
              {editId ? "Update Lead" : "Add New Lead"}
            </h2>
          </div>

          <button
            type="button"
            onClick={closeModal}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-100 text-xl font-semibold leading-none text-slate-500 transition hover:bg-slate-200 hover:text-slate-900 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white"
          >
            x
          </button>
        </div>

        <form onSubmit={submitLead} className="grid grid-cols-1 gap-4">
          <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Lead Name
            <input
              className={inputClass}
              placeholder="Enter lead name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>

          <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Lead Email
            <input
              className={inputClass}
              placeholder="lead@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Status
              <select
                className={inputClass}
                value={status}
                onChange={(e) => setStatus(e.target.value as Lead["status"])}
              >
                <option value="New">New</option>
                <option value="Contacted">Contacted</option>
                <option value="Qualified">Qualified</option>
                <option value="Lost">Lost</option>
              </select>
            </label>

            <label className="text-sm font-semibold text-slate-700 dark:text-slate-200">
              Source
              <select
                className={inputClass}
                value={source}
                onChange={(e) => setSource(e.target.value as Lead["source"])}
              >
                <option value="Website">Website</option>
                <option value="Instagram">Instagram</option>
                <option value="Referral">Referral</option>
              </select>
            </label>
          </div>

          <div className="mt-2 flex justify-end gap-3">
            <button
              type="button"
              onClick={closeModal}
              className="h-10 rounded-lg bg-slate-100 px-5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Cancel
            </button>

            <button className="h-10 rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(37,99,235,0.18)] transition hover:bg-blue-700">
              {editId ? "Update Lead" : "Add Lead"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadModal;
