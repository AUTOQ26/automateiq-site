import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState, useEffect } from "react";
import { sql, hasDb } from "~/db";

/* ── Types ── */

interface Lead {
  id: number;
  name: string;
  email: string;
  company: string;
  message: string;
  source: string;
  created_at: string;
  status: string;
}

/* ── Auth helpers ── */

const AUTH_COOKIE = "admin_auth";

function getAuthCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(?:^|; )${AUTH_COOKIE}=([^;]*)`));
  return match ? match[1] : null;
}

function setAuthCookie(value: string) {
  document.cookie = `${AUTH_COOKIE}=${value}; path=/; max-age=86400; SameSite=Lax`;
}

function clearAuthCookie() {
  document.cookie = `${AUTH_COOKIE}=; path=/; max-age=0`;
}

/* ── Server functions ── */

const doLogin = createServerFn()
  .validator((data: unknown) => {
    if (typeof data !== "object" || !data || typeof (data as any).password !== "string") {
      throw new Error("Invalid input");
    }
    return data as { password: string };
  })
  .handler(async ({ data }) => {
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) {
      return { success: false, error: "Admin password not configured on server." };
    }
    if (data.password === adminPassword) {
      const token = btoa(`${adminPassword}:${Date.now()}`);
      return { success: true, token };
    }
    return { success: false, error: "Incorrect password." };
  });

const fetchLeads = createServerFn()
  .validator((data: unknown) => {
    if (typeof data !== "object" || !data || typeof (data as any).token !== "string") {
      throw new Error("Invalid input");
    }
    return data as { token: string; statusFilter?: string };
  })
  .handler(async ({ data }) => {
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) return { authorized: false, leads: [] as Lead[] };
    // Validate token
    try {
      const decoded = atob(data.token);
      const [pass] = decoded.split(":");
      if (pass !== adminPassword) return { authorized: false, leads: [] as Lead[] };
    } catch {
      return { authorized: false, leads: [] as Lead[] };
    }

    if (!hasDb()) return { authorized: true, noDb: true, leads: [] as Lead[] };

    try {
      let rows: any[];
      if (data.statusFilter && data.statusFilter !== "all") {
        rows = await sql`SELECT * FROM leads WHERE status = ${data.statusFilter} ORDER BY created_at DESC`;
      } else {
        rows = await sql`SELECT * FROM leads ORDER BY created_at DESC`;
      }
      const leads = rows.map((r: any) => ({
        ...r,
        created_at: r.created_at ? String(r.created_at) : "",
      })) as Lead[];
      return { authorized: true, leads };
    } catch (err) {
      console.error("Failed to fetch leads:", err);
      return { authorized: true, leads: [] as Lead[], error: "Database query failed" };
    }
  });

const updateStatus = createServerFn()
  .validator((data: unknown) => {
    if (typeof data !== "object" || !data) throw new Error("Invalid input");
    const d = data as { token: string; id: number; status: string };
    if (typeof d.token !== "string" || typeof d.id !== "number" || typeof d.status !== "string") {
      throw new Error("Invalid input");
    }
    return d;
  })
  .handler(async ({ data }) => {
    const adminPassword = process.env.ADMIN_PASSWORD;
    if (!adminPassword) return { success: false, error: "Not configured" };
    try {
      const decoded = atob(data.token);
      const [pass] = decoded.split(":");
      if (pass !== adminPassword) return { success: false, error: "Unauthorized" };
    } catch {
      return { success: false, error: "Unauthorized" };
    }

    if (!hasDb()) return { success: false, error: "No database" };

    try {
      await sql`UPDATE leads SET status = ${data.status} WHERE id = ${data.id}`;
      return { success: true };
    } catch (err) {
      console.error("Failed to update lead:", err);
      return { success: false, error: "Update failed" };
    }
  });

/* ── Route ── */

export const Route = createFileRoute("/admin/leads")({
  component: AdminLeadsPage,
});

/* ── Component ── */

const STATUS_OPTIONS = ["new", "contacted", "qualified", "closed"] as const;
const STATUS_COLORS: Record<string, string> = {
  new: "bg-blue-100 text-blue-700",
  contacted: "bg-yellow-100 text-yellow-700",
  qualified: "bg-green-100 text-green-700",
  closed: "bg-gray-100 text-gray-500",
};

function AdminLeadsPage() {
  const [authToken, setAuthToken] = useState<string | null>(() => {
    if (typeof window !== "undefined") return getAuthCookie();
    return null;
  });
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [noDb, setNoDb] = useState(false);

  // Load leads when authenticated
  useEffect(() => {
    if (!authToken) return;
    setLoading(true);
    fetchLeads({ data: { token: authToken, statusFilter } }).then((result) => {
      if (!result.authorized) {
        clearAuthCookie();
        setAuthToken(null);
      } else {
        if (result.noDb) setNoDb(true);
        setLeads(result.leads);
      }
      setLoading(false);
    }).catch(() => {
      setLoading(false);
    });
  }, [authToken, statusFilter]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setLoggingIn(true);
    try {
      const result = await doLogin({ data: { password } });
      if (result.success && result.token) {
        setAuthCookie(result.token);
        setAuthToken(result.token);
      } else {
        setLoginError(result.error || "Login failed");
      }
    } catch (err) {
      setLoginError("Login failed. Please try again.");
    }
    setLoggingIn(false);
  };

  const handleLogout = () => {
    clearAuthCookie();
    setAuthToken(null);
    setLeads([]);
    setSelectedLead(null);
  };

  const handleStatusChange = async (id: number, status: string) => {
    if (!authToken) return;
    const result = await updateStatus({ data: { token: authToken, id, status } });
    if (result.success) {
      setLeads((prev) =>
        prev.map((l) => (l.id === id ? { ...l, status } : l))
      );
      if (selectedLead && selectedLead.id === id) {
        setSelectedLead((prev) => (prev ? { ...prev, status } : null));
      }
    }
  };

  // ── Login view ──
  if (!authToken) {
    return (
      <main className="flex min-h-[80vh] items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-bold text-gray-900">Admin Login</h1>
              <p className="mt-1 text-sm text-gray-500">Enter the admin password to continue.</p>
            </div>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 text-gray-900 placeholder-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                  placeholder="Enter admin password"
                  autoFocus
                />
              </div>
              {loginError && (
                <p className="text-sm text-red-600">{loginError}</p>
              )}
              <button
                type="submit"
                disabled={loggingIn || !password}
                className="w-full rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 disabled:opacity-50 transition-all"
              >
                {loggingIn ? "Logging in..." : "Login"}
              </button>
            </form>
          </div>
        </div>
      </main>
    );
  }

  // ── Dashboard view ──
  return (
    <main className="min-h-[80vh] bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Leads Dashboard</h1>
            <p className="text-sm text-gray-500">
              {noDb
                ? "Database not configured — no leads stored."
                : `${leads.length} lead${leads.length !== 1 ? "s" : ""}`}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm text-gray-700 bg-white focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            >
              <option value="all">All Statuses</option>
              {STATUS_OPTIONS.map((s) => (
                <option key={s} value={s}>
                  {s.charAt(0).toUpperCase() + s.slice(1)}
                </option>
              ))}
            </select>
            <button
              onClick={handleLogout}
              className="rounded-xl border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors"
            >
              Logout
            </button>
          </div>
        </div>

        {noDb && (
          <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800">
            ⚠️ Database not configured. Set <code className="bg-amber-100 px-1 rounded">DATABASE_URL</code> to enable lead storage. Form submissions are accepted but not persisted.
          </div>
        )}

        {/* Leads table */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
          </div>
        ) : leads.length === 0 && !noDb ? (
          <div className="rounded-2xl border border-gray-200 bg-white p-12 text-center">
            <p className="text-gray-500">No leads yet. Leads from the contact form will appear here.</p>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Table */}
            <div className="lg:col-span-2 overflow-x-auto rounded-2xl border border-gray-200 bg-white">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50 text-left">
                    <th className="px-6 py-3 font-semibold text-gray-600">Name</th>
                    <th className="px-6 py-3 font-semibold text-gray-600">Email</th>
                    <th className="px-6 py-3 font-semibold text-gray-600">Company</th>
                    <th className="px-6 py-3 font-semibold text-gray-600">Status</th>
                    <th className="px-6 py-3 font-semibold text-gray-600">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead) => (
                    <tr
                      key={lead.id}
                      onClick={() => setSelectedLead(lead)}
                      className={`cursor-pointer border-b border-gray-50 transition-colors hover:bg-indigo-50/50 ${
                        selectedLead?.id === lead.id ? "bg-indigo-50" : ""
                      }`}
                    >
                      <td className="px-6 py-3 font-medium text-gray-900">{lead.name}</td>
                      <td className="px-6 py-3 text-gray-600">{lead.email}</td>
                      <td className="px-6 py-3 text-gray-600">{lead.company || "—"}</td>
                      <td className="px-6 py-3">
                        <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${STATUS_COLORS[lead.status] || "bg-gray-100 text-gray-600"}`}>
                          {lead.status}
                        </span>
                      </td>
                      <td className="px-6 py-3 text-gray-500 text-xs">
                        {lead.created_at ? new Date(lead.created_at).toLocaleDateString() : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Detail panel */}
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              {selectedLead ? (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Lead Details</h3>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="font-medium text-gray-500">Name</dt>
                      <dd className="text-gray-900">{selectedLead.name}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Email</dt>
                      <dd className="text-gray-900">{selectedLead.email}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Company</dt>
                      <dd className="text-gray-900">{selectedLead.company || "—"}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Source</dt>
                      <dd className="text-gray-900">{selectedLead.source || "website"}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Message</dt>
                      <dd className="mt-1 whitespace-pre-wrap text-gray-700 bg-gray-50 rounded-lg p-3">
                        {selectedLead.message || "No message"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Date</dt>
                      <dd className="text-gray-900">
                        {selectedLead.created_at
                          ? new Date(selectedLead.created_at).toLocaleString()
                          : "—"}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-medium text-gray-500">Status</dt>
                      <dd className="mt-1">
                        <select
                          value={selectedLead.status}
                          onChange={(e) => handleStatusChange(selectedLead.id, e.target.value)}
                          className="w-full rounded-lg border border-gray-300 px-3 py-1.5 text-sm text-gray-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
                        >
                          {STATUS_OPTIONS.map((s) => (
                            <option key={s} value={s}>
                              {s.charAt(0).toUpperCase() + s.slice(1)}
                            </option>
                          ))}
                        </select>
                      </dd>
                    </div>
                  </dl>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center py-12 text-center text-gray-400 text-sm">
                  Select a lead to view details
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
