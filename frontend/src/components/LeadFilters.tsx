interface Props {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;

  filterStatus: string;
  setFilterStatus: React.Dispatch<React.SetStateAction<string>>;

  filterSource: string;
  setFilterSource: React.Dispatch<React.SetStateAction<string>>;

  sort: string;
  setSort: React.Dispatch<React.SetStateAction<string>>;

  setPage: React.Dispatch<React.SetStateAction<number>>;
}

const inputClass =
  "h-11 w-full rounded-lg bg-slate-50 px-4 text-sm text-slate-900 outline-none ring-1 ring-inset ring-slate-200 transition placeholder:text-slate-400 hover:bg-white focus:bg-white focus:ring-2 focus:ring-blue-500 dark:bg-slate-950 dark:text-slate-100 dark:ring-slate-700 dark:placeholder:text-slate-500 dark:hover:bg-slate-900 dark:focus:bg-slate-900";

const LeadFilters = ({
  search,
  setSearch,
  filterStatus,
  setFilterStatus,
  filterSource,
  setFilterSource,
  sort,
  setSort,
  setPage
}: Props) => {
  return (
    <div className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-200 transition-colors md:p-6 dark:bg-slate-900 dark:ring-slate-800">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-4">
        <input
          className={inputClass}
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className={inputClass}
          value={filterStatus}
          onChange={(e) => {
            setFilterStatus(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Status</option>
          <option value="New">New</option>
          <option value="Contacted">Contacted</option>
          <option value="Qualified">Qualified</option>
          <option value="Lost">Lost</option>
        </select>

        <select
          className={inputClass}
          value={filterSource}
          onChange={(e) => {
            setFilterSource(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Sources</option>
          <option value="Website">Website</option>
          <option value="Instagram">Instagram</option>
          <option value="Referral">Referral</option>
        </select>

        <select
          className={inputClass}
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="latest">Latest</option>
          <option value="oldest">Oldest</option>
        </select>
      </div>
    </div>
  );
};

export default LeadFilters;
