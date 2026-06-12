import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const statusFilter = typeof params.status === "string" ? params.status : null;

  // Fetch leads from Supabase
  let query = supabase
    .from("leads")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(100);

  if (statusFilter) {
    query = query.eq("status", statusFilter);
  }

  const { data: leads, error } = await query;

  if (error) {
    return (
      <div className="bg-red-300 border-4 border-black rounded-xl p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-2xl font-black">❌ Error loading leads</h2>
        <p className="font-bold">{error.message}</p>
      </div>
    );
  }

  const leadsList = leads || [];

  // Status counts
  const counts = {
    all: leadsList.length,
    new: leadsList.filter((l) => l.status === "new").length,
    emailed: leadsList.filter((l) => l.status === "emailed").length,
    no_email: leadsList.filter((l) => l.status === "no_email").length,
    unsubscribed: leadsList.filter((l) => l.unsubscribed === true).length,
  };

  const statusColors: Record<string, string> = {
    new: "bg-cyan-300",
    emailed: "bg-green-400",
    no_email: "bg-red-400",
    contacted: "bg-yellow-300",
  };

  const hasEmail = (lead: any) => lead.email && lead.email.length > 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-4xl font-black text-black">Lead Management</h2>
        <Link
          href="/"
          className="px-4 py-2 bg-white border-2 border-black rounded-full font-bold hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          ← Back to Home
        </Link>
      </div>

      {/* Filter Pills */}
      <div className="flex gap-2 flex-wrap">
        <FilterPill label="All" count={counts.all} active={!statusFilter} href="/leads" />
        <FilterPill label="New" count={counts.new} active={statusFilter === "new"} href="/leads?status=new" />
        <FilterPill label="Emailed" count={counts.emailed} active={statusFilter === "emailed"} href="/leads?status=emailed" />
        <FilterPill label="No Email" count={counts.no_email} active={statusFilter === "no_email"} href="/leads?status=no_email" />
        <FilterPill label="Unsubscribed" count={counts.unsubscribed} active={statusFilter === "unsubscribed"} href="/leads?status=unsubscribed" />
      </div>

      {/* Leads Table */}
      <div className="bg-white border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 border-b-4 border-black">
              <tr>
                <th className="px-4 py-3 font-black text-sm">Company</th>
                <th className="px-4 py-3 font-black text-sm">City</th>
                <th className="px-4 py-3 font-black text-sm">Industry</th>
                <th className="px-4 py-3 font-black text-sm">Status</th>
                <th className="px-4 py-3 font-black text-sm">Email</th>
                <th className="px-4 py-3 font-black text-sm">Website</th>
                <th className="px-4 py-3 font-black text-sm">Date</th>
              </tr>
            </thead>
            <tbody>
              {leadsList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center font-bold text-gray-500">
                    No leads found. Run discovery first!
                  </td>
                </tr>
              ) : (
                leadsList.map((lead) => (
                  <tr
                    key={lead.id}
                    className="border-b-2 border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-bold">{lead.company_name}</td>
                    <td className="px-4 py-3 text-sm">{lead.city}</td>
                    <td className="px-4 py-3 text-sm">{lead.industry}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border-2 border-black ${
                          statusColors[lead.status] || "bg-gray-300"
                        }`}
                      >
                        {lead.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      {hasEmail(lead) ? (
                        <span className="flex items-center gap-1 text-sm font-bold text-green-700">
                          ✅ {lead.email}
                        </span>
                      ) : (
                        <span className="text-sm font-bold text-red-600">❌ Missing</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {lead.website ? (
                        <a
                          href={lead.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-bold text-blue-600 underline hover:text-blue-800"
                        >
                          Link ↗
                        </a>
                      ) : (
                        <span className="text-sm text-gray-400">—</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-xs font-bold text-gray-600">
                      {new Date(lead.created_at).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FilterPill({
  label,
  count,
  active,
  href,
}: {
  label: string;
  count: number;
  active: boolean;
  href: string;
}) {
  return (
    <Link
      href={href}
      className={`px-4 py-2 border-2 border-black rounded-full font-bold text-sm transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
        active
          ? "bg-black text-white shadow-none translate-x-[2px] translate-y-[2px]"
          : "bg-white text-black hover:bg-gray-100"
      }`}
    >
      {label} ({count})
    </Link>
  );
}