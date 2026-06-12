import { supabase } from "@/lib/supabase";

export default async function HomePage() {
  // Fetch stats from daily_stats table
  const { data: stats } = await supabase
    .from("daily_stats")
    .select("*")
    .order("date", { ascending: false })
    .limit(7);

  const today = stats?.[0] || {
    leads_found: 0,
    emails_sent: 0,
    followups_sent: 0,
    errors: 0,
  };

  const totalLeads = stats?.reduce((sum, s) => sum + (s.leads_found || 0), 0) || 0;
  const totalEmails = stats?.reduce((sum, s) => sum + (s.emails_sent || 0), 0) || 0;

  return (
    <div className="space-y-8">
      {/* Title */}
      <h2 className="text-4xl font-black text-black">Command Centre</h2>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard
          title="Leads Found"
          value={today.leads_found || 0}
          total={totalLeads}
          icon="🔍"
          color="bg-cyan-300"
        />
        <StatCard
          title="Emails Sent"
          value={today.emails_sent || 0}
          total={totalEmails}
          icon="📧"
          color="bg-pink-400"
        />
        <StatCard
          title="Follow-ups"
          value={today.followups_sent || 0}
          total={0}
          icon="🔄"
          color="bg-green-400"
        />
        <StatCard
          title="Errors"
          value={today.errors || 0}
          total={0}
          icon="❌"
          color="bg-yellow-300"
        />
      </div>

      {/* Recent Activity */}
      <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">
          📊 Last 7 Days Activity
        </h3>
        {stats && stats.length > 0 ? (
          <div className="space-y-2">
            {stats.map((stat) => (
              <div
                key={stat.date}
                className="flex justify-between items-center py-2 border-b border-gray-200"
              >
                <span className="font-bold">{stat.date}</span>
                <div className="flex gap-4 text-sm">
                  <span>🔍 {stat.leads_found || 0}</span>
                  <span>📧 {stat.emails_sent || 0}</span>
                  <span>🔄 {stat.followups_sent || 0}</span>
                  <span className="text-red-600">❌ {stat.errors || 0}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No data yet. Run your first campaign!</p>
        )}
      </div>

      {/* Quick Actions */}
      <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">
          ⚡ Quick Actions
        </h3>
        <div className="flex gap-4 flex-wrap">
          <a
            href="/leads"
            className="px-6 py-3 bg-cyan-300 border-2 border-black rounded-lg font-bold hover:bg-cyan-400 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            View All Leads →
          </a>
          <a
            href="/settings"
            className="px-6 py-3 bg-yellow-300 border-2 border-black rounded-lg font-bold hover:bg-yellow-400 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Campaign Settings ⚙️
          </a>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  title,
  value,
  total,
  icon,
  color,
}: {
  title: string;
  value: number;
  total: number;
  icon: string;
  color: string;
}) {
  return (
    <div
      className={`${color} border-4 border-black rounded-xl p-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]`}
    >
      <div className="text-3xl mb-1">{icon}</div>
      <div className="text-3xl font-black text-black">{value}</div>
      <div className="text-sm font-bold text-black/70">{title}</div>
      {total > 0 && (
        <div className="text-xs mt-1 font-bold text-black/50">
          Total: {total}
        </div>
      )}
    </div>
  );
}