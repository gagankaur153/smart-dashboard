import type { Lead } from "../types/Lead";

interface Props {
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
}

const inputClass =
  "h-11 w-full rounded-lg bg-slate-50 px-4 text-sm text-slate-900 outline-none ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 hover:bg-white focus:bg-white focus:ring-2 focus:ring-blue-500";

const LeadForm = ({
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
  resetForm
}: Props) => {
  return (
    <form
      onSubmit={submitLead}
      className="grid grid-cols-1 gap-3 rounded-2xl bg-white p-5 shadow-[0_10px_35px_rgba(15,23,42,0.06)] md:grid-cols-5"
    >
      <input className={inputClass} placeholder="Lead name" value={name} onChange={(e) => setName(e.target.value)} />

      <input className={inputClass} placeholder="Lead email" value={email} onChange={(e) => setEmail(e.target.value)} />

      <select className={inputClass} value={status} onChange={(e) => setStatus(e.target.value as Lead["status"])}>
        <option value="New">New</option>
        <option value="Contacted">Contacted</option>
        <option value="Qualified">Qualified</option>
        <option value="Lost">Lost</option>
      </select>

      <select className={inputClass} value={source} onChange={(e) => setSource(e.target.value as Lead["source"])}>
        <option value="Website">Website</option>
        <option value="Instagram">Instagram</option>
        <option value="Referral">Referral</option>
      </select>

      <button className="h-11 rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white shadow-[0_8px_18px_rgba(37,99,235,0.18)] transition hover:bg-blue-700">
        {editId ? "Update Lead" : "Add Lead"}
      </button>

      {editId && (
        <button
          type="button"
          onClick={resetForm}
          className="h-11 rounded-lg bg-slate-100 px-4 text-sm font-semibold text-slate-700 transition hover:bg-slate-200 md:col-span-5"
        >
          Cancel Edit
        </button>
      )}
    </form>
  );
};

export default LeadForm;
