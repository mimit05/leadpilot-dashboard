import { supabase } from "@/lib/supabase";
import Link from "next/link";
import { revalidatePath } from "next/cache";

async function updateSetting(formData: FormData) {
  "use server";
  const key = formData.get("key") as string;
  const value = formData.get("value") as string;
  if (!key || value === null) return;

  await supabase.from("config_settings").update({ value }).eq("key", key);
  revalidatePath("/settings");
}

export default async function SettingsPage() {
  const { data: settings } = await supabase.from("config_settings").select("*");
  const s: Record<string, string> = {};
  settings?.forEach((row) => {
    s[row.key] = row.value;
  });

  const isWarmup = s.warmup_mode === "true";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <h2 className="text-4xl font-black text-black">Campaign Settings</h2>
        <Link
          href="/"
          className="px-4 py-2 bg-white border-2 border-black rounded-full font-bold hover:bg-black hover:text-white transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
        >
          ← Back to Home
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Warmup Mode Toggle */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">🌱 Warmup Mode</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            Limit daily emails during reputation building
          </p>
          <div className="flex items-center gap-4">
            <form action={updateSetting}>
              <input type="hidden" name="key" value="warmup_mode" />
              <input type="hidden" name="value" value="true" />
              <button
                type="submit"
                className={`px-6 py-3 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  isWarmup
                    ? "bg-green-400 shadow-none translate-x-[2px] translate-y-[2px]"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                ON
              </button>
            </form>
            <form action={updateSetting}>
              <input type="hidden" name="key" value="warmup_mode" />
              <input type="hidden" name="value" value="false" />
              <button
                type="submit"
                className={`px-6 py-3 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all ${
                  !isWarmup
                    ? "bg-red-400 shadow-none translate-x-[2px] translate-y-[2px]"
                    : "bg-white hover:bg-gray-100"
                }`}
              >
                OFF
              </button>
            </form>
          </div>
          <p className="text-sm font-bold mt-3 text-gray-600">
            Status: {isWarmup ? "✅ Active" : "❌ Inactive"}
          </p>
        </div>

        {/* Warmup Daily Limit */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">📧 Warmup Daily Limit</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            Max emails per day during warmup
          </p>
          <form action={updateSetting} className="flex items-center gap-2">
            <input type="hidden" name="key" value="warmup_daily_limit" />
            <input
              type="number"
              name="value"
              defaultValue={s.warmup_daily_limit || "5"}
              min="0"
              max="100"
              className="w-24 px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-cyan-300 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Save
            </button>
          </form>
        </div>

        {/* Daily Lead Limit */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">🔍 Daily Lead Limit</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            Max leads to discover per day
          </p>
          <form action={updateSetting} className="flex items-center gap-2">
            <input type="hidden" name="key" value="daily_lead_limit" />
            <input
              type="number"
              name="value"
              defaultValue={s.daily_lead_limit || "30"}
              min="1"
              max="200"
              className="w-24 px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-pink-400 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Save
            </button>
          </form>
        </div>

        {/* Target City */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">🏙️ Target City</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            City for lead discovery
          </p>
          <form action={updateSetting} className="flex items-center gap-2">
            <input type="hidden" name="key" value="target_city" />
            <input
              type="text"
              name="value"
              defaultValue={s.target_city || "Miami"}
              className="flex-1 px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-yellow-300 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Save
            </button>
          </form>
        </div>

        {/* Target Industry */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">🔧 Target Industry</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            Industry for lead discovery
          </p>
          <form action={updateSetting} className="flex items-center gap-2">
            <input type="hidden" name="key" value="target_industry" />
            <input
              type="text"
              name="value"
              defaultValue={s.target_industry || "plumber"}
              className="flex-1 px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-orange-300 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Save
            </button>
          </form>
        </div>

        {/* Target Country */}
        <div className="bg-white border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <h3 className="text-lg font-black mb-1">🌍 Target Country</h3>
          <p className="text-sm font-bold text-gray-600 mb-4">
            Country for lead discovery
          </p>
          <form action={updateSetting} className="flex items-center gap-2">
            <input type="hidden" name="key" value="target_country" />
            <input
              type="text"
              name="value"
              defaultValue={s.target_country || "USA"}
              className="flex-1 px-4 py-3 border-2 border-black rounded-lg font-bold text-lg bg-white shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            />
            <button
              type="submit"
              className="px-4 py-3 bg-purple-300 border-2 border-black rounded-lg font-bold shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-[2px] hover:translate-y-[2px] transition-all"
            >
              Save
            </button>
          </form>
        </div>
      </div>

      {/* Emergency Stop */}
      <div className="bg-red-300 border-4 border-black rounded-xl p-6 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
        <h3 className="text-xl font-black mb-2">🚨 Emergency Stop</h3>
        <p className="font-bold mb-4">
          Immediately pause all campaign activity
        </p>
        <form action={updateSetting} className="inline">
          <input type="hidden" name="key" value="warmup_mode" />
          <input type="hidden" name="value" value="true" />
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white border-2 border-black rounded-lg font-bold hover:bg-white hover:text-black transition-colors shadow-[2px_2px_0px_0px_rgba(255,255,255,1)]"
          >
            STOP ALL CAMPAIGNS
          </button>
        </form>
      </div>
    </div>
  );
}