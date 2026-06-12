import { supabase } from "@/lib/supabase";
import Link from "next/link";

export default async function EmailsPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const typeFilter = typeof params.type === "string" ? params.type : null;

  let query = supabase
    .from("emails")
    .select("*, leads(company_name)")
    .order("created_at", { ascending: false })
    .limit(100);

  if (typeFilter) {
    query = query.eq("email_type", typeFilter);
  }

  const { data: emails, error } = await query;

  if (error) {
    return (
      <div className="bg-red-300 border-4 border-black rounded-xl p-8 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h2 className="text-2xl font-black">❌ Error loading emails</h2>
        <p className="font-bold">{error.message}</p>
      </div>
    );
  }

  const emailList = emails || [];
  const counts = {
    all: emailList.length,
    cold: emailList.filter((e) => e.email_type === "cold").length,
    followup: emailList.filter((e) => e.email_type === "followup").length,
  };

  const providerColors: Record<string, string> = {
    cerebras: "bg-cyan-300",
    groq: "bg-pink-400",
    gemini: "bg-green-400",
    unknown: "bg-gray-300",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-4xl font-black text-black">Email Log</h2>
        <Link
          href="/"
          className="px-4 py-2 bg-white border-2 border-black rounded-full font-bold hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="flex gap-2 flex-wrap">
        <FilterPill label="All" count={counts.all} active={!typeFilter} href="/emails" />
        <FilterPill label="Cold" count={counts.cold} active={typeFilter === "cold"} href="/emails?type=cold" />
        <FilterPill label="Follow-up" count={counts.followup} active={typeFilter === "followup"} href="/emails?type=followup" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <StatCard label="Total Sent" value={counts.all} color="bg-cyan-300" />
        <StatCard label="Cold Emails" value={counts.cold} color="bg-pink-400" />
        <StatCard label="Follow-ups" value={counts.followup} color="bg-green-400" />
      </div>

      <div className="bg-white border-4 border-black rounded-xl shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-100 border-b-4 border-black">
              <tr>
                <th className="px-4 py-3 font-black text-sm">To</th>
                <th className="px-4 py-3 font-black text-sm">Company</th>
                <th className="px-4 py-3 font-black text-sm">Subject</th>
                <th className="px-4 py-3 font-black text-sm">Type</th>
                <th className="px-4 py-3 font-black text-sm">AI</th>
                <th className="px-4 py-3 font-black text-sm">Status</th>
                <th className="px-4 py-3 font-black text-sm">Date</th>
              </tr>
            </thead>
            <tbody>
              {emailList.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center font-bold text-gray-500">
                    No emails sent yet. Run a campaign first!
                  </td>
                </tr>
              ) : (
                emailList.map((email) => (
                  <tr
                    key={email.id}
                    className="border-b-2 border-gray-200 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-4 py-3 font-bold text-sm">{email.recipient_email}</td>
                    <td className="px-4 py-3 text-sm font-bold">
                      {email.leads?.company_name || "—"}
                    </td>
                    <td className="px-4 py-3 text-sm max-w-xs truncate font-bold">
                      {email.subject}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border-2 border-black ${
                          email.email_type === "cold"
                            ? "bg-pink-400"
                            : email.email_type === "followup"
                            ? "bg-green-400"
                            : "bg-gray-300"
                        }`}
                      >
                        {email.email_type}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border-2 border-black ${
                          providerColors[email.ai_provider || "unknown"] || "bg-gray-300"
                        }`}
                      >
                        {email.ai_provider || "unknown"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-black border-2 border-black ${
                          email.status === "sent"
                            ? "bg-green-400"
                            : email.status === "failed"
                            ? "bg-red-400"
                            : "bg-yellow-300"
                        }`}
                      >
                        {email.status || "sent"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs font-bold text-gray-600">
                      {new Date(email.created_at).toLocaleDateString()}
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

function FilterPill({ label, count, active, href }: { label: string; count: number; active: boolean; href: string }) {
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

function StatCard({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div className={`${color} border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}>
      <div className="text-3xl font-black text-black">{value}</div>
      <div className="text-sm font-bold text-black/70">{label}</div>
    </div>
  );
}