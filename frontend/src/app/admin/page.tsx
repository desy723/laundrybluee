"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import Link from "next/link";

interface DashboardStats {
  total_users: number;
  total_bookings: number;
  status_breakdown: { status: string; count: number }[];
  recent_activity: {
    id: number;
    user_name: string;
    service: string;
    status: string;
    created_at: string;
  }[];
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get("/admin/dashboard-stats");
        setStats(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const getCount = (status: string) =>
    stats?.status_breakdown.find((s) => s.status === status)?.count || 0;

  if (loading) return <div className="p-8 text-center animate-pulse text-[#393E46]">Memuat Dashboard...</div>;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* --- HEADER --- */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-xl border border-blue-100 shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-[#393E46]">Halo, Admin! 👋</h1>
          <p className="text-[#393E46]/60 text-sm mt-1">
            Ada <span className="font-bold text-blue-600">{getCount('pending')} pesanan baru</span> yang perlu diproses hari ini.
          </p>
        </div>
        <Link 
          href="/admin/bookings" 
          className="px-6 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow-lg shadow-blue-600/20"
        >
          Kelola Pesanan →
        </Link>
      </div>

      {/* --- STATISTIC CARDS --- */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          label="Total Pengguna" 
          value={stats?.total_users} 
          icon="👥" 
          color="blue" 
        />
        <StatsCard 
          label="Total Pesanan" 
          value={stats?.total_bookings} 
          icon="📦" 
          color="dark" 
        />
        <StatsCard 
          label="Perlu Proses" 
          value={getCount('pending')} 
          icon="⏳" 
          color="sky" 
          highlight 
        />
        <StatsCard 
          label="Selesai" 
          value={getCount('completed')} 
          icon="✅" 
          color="green" 
        />
      </div>

      {/* --- RECENT ORDERS --- */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-slate-50">
          <h2 className="font-bold text-[#393E46]">Pesanan Masuk Terbaru</h2>
          <Link href="/admin/bookings" className="text-xs font-semibold text-blue-600 hover:underline">
            Lihat Semua
          </Link>
        </div>
        
        <div className="divide-y divide-gray-100">
          {stats?.recent_activity?.length === 0 ? (
            <div className="p-8 text-center text-gray-400">Belum ada pesanan masuk.</div>
          ) : (
            stats?.recent_activity.map((item) => (
              <div key={item.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${
                    item.status === 'pending' ? 'bg-sky-50 text-sky-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    #{item.id}
                  </div>
                  <div>
                    <p className="font-semibold text-[#393E46] text-sm">{item.user_name}</p>
                    <p className="text-xs text-[#393E46]/60">{item.service}</p>
                  </div>
                </div>
                <div className="text-right">
                   <StatusBadge status={item.status} />
                   <p className="text-[10px] text-gray-400 mt-1">
                     {new Date(item.created_at).toLocaleDateString()}
                   </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// --- COMPONENTS KECIL ---

function StatsCard({ label, value, icon, color, highlight }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600",
    dark: "bg-[#393E46]/10 text-[#393E46]",
    sky: "bg-sky-50 text-sky-600",
    green: "bg-green-50 text-green-600",
  };

  return (
    <div className={`p-6 rounded-xl border bg-white flex items-center justify-between transition-all ${highlight ? 'ring-2 ring-blue-500 border-transparent shadow-md' : 'border-gray-100'}`}>
      <div>
        <p className="text-xs font-bold text-[#393E46]/50 uppercase tracking-wider">{label}</p>
        <p className="text-3xl font-extrabold text-[#393E46] mt-2">{value || 0}</p>
      </div>
      <div className={`p-3 rounded-lg ${colors[color] || colors.dark}`}>
        <span className="text-xl">{icon}</span>
      </div>
    </div>
  );
}

// Perubahan warna badge agar selaras dengan halaman Manajemen Pesanan
function StatusBadge({ status }: { status: string }) {
  const styles: any = {
    pending: "bg-amber-100 text-amber-800 border-amber-200",
    confirmed: "bg-blue-100 text-blue-800 border-blue-200", 
    processing: "bg-sky-100 text-sky-800 border-sky-200", 
    completed: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };
  return (
    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${styles[status] || "bg-gray-100 text-gray-600"}`}>
      {status}
    </span>
  );
}