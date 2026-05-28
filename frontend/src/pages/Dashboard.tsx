import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { toast } from "react-toastify";
import { getErrorMessage } from "../utils/getErrorMessage";
import type { Lead } from "../types/Lead";
import LeadFilters from "../components/LeadFilters";
import LeadTable from "../components/LeadTable";
import Pagination from "../components/Pagination";
import Navbar from "../components/Navbar";
import LeadModal from "../components/LeadModel";
import LeadDetailsModal from "../components/LeadDetailsModal";

interface User {
  _id: string;
  name: string;
  email: string;
  role: "admin" | "sales";
}

const Dashboard = () => {
  const navigate = useNavigate();
  const apiBaseURL = api.defaults.baseURL || "http://localhost:3000/api";

  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [detailsLoading, setDetailsLoading] = useState(false);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Lead["status"]>("New");
  const [source, setSource] = useState<Lead["source"]>("Website");

  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterSource, setFilterSource] = useState("");
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const fetchCurrentUser = async () => {
    try {
      const res = await api.get("/auth/me");
      setCurrentUser(res.data.user);
    } catch {
      navigate("/");
    }
  };

  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true);

      const res = await api.get("/leads", {
        params: {
          search: debouncedSearch,
          status: filterStatus,
          source: filterSource,
          sort,
          page
        }
      });

      setLeads(res.data.leads);
      setTotalPages(res.data.pagination.totalPages || 1);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Failed to fetch leads"));
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, filterStatus, filterSource, page, sort]);

  const resetForm = () => {
    setEditId(null);
    setName("");
    setEmail("");
    setStatus("New");
    setSource("Website");
  };

  const openAddModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const submitLead = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !source) {
      toast.error("Name, email and source are required");
      return;
    }

    try {
      if (editId) {
        await api.put(`/leads/${editId}`, { name, email, status, source });
        toast.success("Lead updated");
      } else {
        await api.post("/leads", { name, email, status, source });
        toast.success("Lead created");
      }

      resetForm();
      setIsModalOpen(false);
      void fetchLeads();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Operation failed"));
    }
  };

  const startEdit = (lead: Lead) => {
    setEditId(lead._id);
    setName(lead.name);
    setEmail(lead.email);
    setStatus(lead.status);
    setSource(lead.source);
    setIsModalOpen(true);
  };

  const viewLead = async (id: string) => {
    try {
      setSelectedLead(null);
      setDetailsLoading(true);
      setIsDetailsOpen(true);

      const res = await api.get(`/leads/${id}`);
      setSelectedLead(res.data.lead);
    } catch (error: unknown) {
      setIsDetailsOpen(false);
      toast.error(getErrorMessage(error, "Failed to fetch lead details"));
    } finally {
      setDetailsLoading(false);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;

    try {
      await api.delete(`/leads/${id}`);
      toast.success("Lead deleted");
      void fetchLeads();
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Delete failed"));
    }
  };

  const exportCSV = () => {
    window.open(`${apiBaseURL}/leads/export/csv`, "_blank");
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout");
      toast.success("Logged out");
      navigate("/");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Logout failed"));
    }
  };

  useEffect(() => {
    void fetchCurrentUser();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    void fetchLeads();
  }, [fetchLeads]);

  return (
    <div className="min-h-screen bg-blue-50/40 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentUser={currentUser}
        onExportCSV={exportCSV}
        onLogout={logout}
      />

      <main className="mx-auto max-w-7xl space-y-5 px-4 py-6 md:px-6 lg:px-8">
        <div className="flex flex-col gap-4 rounded-2xl bg-white px-5 py-5 shadow-sm ring-1 ring-slate-200 transition-colors md:flex-row md:items-center md:justify-between md:px-6 dark:bg-slate-900 dark:ring-slate-800">
          <div>
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Manage Leads</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Add, filter, update and track all sales leads from one place.
            </p>
          </div>

          <button
            onClick={openAddModal}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-blue-600 px-5 text-sm font-semibold text-white shadow-md transition hover:bg-blue-700"
          >
            + Add Lead
          </button>
        </div>

        <LeadFilters
          search={search}
          setSearch={setSearch}
          filterStatus={filterStatus}
          setFilterStatus={setFilterStatus}
          filterSource={filterSource}
          setFilterSource={setFilterSource}
          sort={sort}
          setSort={setSort}
          setPage={setPage}
        />

        <LeadTable
          leads={leads}
          loading={loading}
          viewLead={viewLead}
          startEdit={startEdit}
          deleteLead={deleteLead}
        />

        <Pagination
          page={page}
          totalPages={totalPages}
          onPrev={() => setPage(page - 1)}
          onNext={() => setPage(page + 1)}
        />

        <LeadModal
          isOpen={isModalOpen}
          editId={editId}
          name={name}
          setName={setName}
          email={email}
          setEmail={setEmail}
          status={status}
          setStatus={setStatus}
          source={source}
          setSource={setSource}
          submitLead={submitLead}
          resetForm={resetForm}
          onClose={() => setIsModalOpen(false)}
        />

        <LeadDetailsModal
          isOpen={isDetailsOpen}
          lead={selectedLead}
          loading={detailsLoading}
          onClose={() => setIsDetailsOpen(false)}
        />
      </main>
    </div>
  );
};

export default Dashboard;
