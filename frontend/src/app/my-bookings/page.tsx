"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { authApi, bookingApi } from "@/lib/api";

interface Booking {
  id: number;
  service: string;
  weight?: number | string; // Menggantikan shoe data ke weight
  pickup_address: string;
  pickup_date: string;
  pickup_time: string;
  status: string;
  created_at: string;
  total_price?: number; 
  notes?: string;
}

export default function MyBookingsPage() {
  const router = useRouter();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!authApi.isAuthenticated()) {
      router.push("/login");
      return;
    }
    fetchBookings();
  }, [router]);

  const fetchBookings = async () => {
    try {
      const result = await bookingApi.getAll();

      if (result.error) {
        setError(result.error);
      } else {
        const dataBookings = Array.isArray(result.data) ? result.data : [];
        setBookings(dataBookings);
      }
    } catch (err) {
      setError("Gagal memuat riwayat booking.");
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending": return "Menunggu Pembayaran";
      case "confirmed": return "Menunggu Kurir"; 
      case "on_pickup": return "Sedang menuju ke alamat tujuan."; 
      case "processing": return "Sedang Dicuci / Diproses"; 
      case "on_delivery": return "Sedang diantar ke alamat tujuan."; 
      case "completed": return "✅ Selesai"; 
      case "cancelled": return "❌ Dibatalkan";
      default: return status;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "confirmed": return "bg-sky-50 text-sky-700 border-sky-200";
      case "on_pickup": return "bg-orange-100 text-orange-800 border-orange-200"; 
      case "processing": return "bg-amber-100 text-amber-800 border-amber-200";
      case "on_delivery": return "bg-purple-100 text-purple-800 border-purple-200"; 
      case "completed": return "bg-green-100 text-green-800 border-green-200";
      case "cancelled": return "bg-red-100 text-red-800 border-red-200";
      default: return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] py-12 px-4 text-slate-800">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Header Page */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-slate-800">My Bookings</h1>
              <p className="text-slate-500 mt-1">Riwayat & Lacak Status Pesanan</p>
            </div>
            <button
              onClick={() => router.push("/booking")}
              className="bg-sky-500 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-sky-600 transition-all shadow-md flex items-center gap-2"
            >
              <span className="text-lg">+</span> Booking Baru
            </button>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block w-10 h-10 border-4 border-sky-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-400">Memuat data...</p>
            </div>
          ) : error ? (
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-xl">
              {error}
            </div>
          ) : bookings.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-sky-500/10">
              <p className="text-slate-400 text-lg mb-4">Belum ada riwayat booking.</p>
              <button
                onClick={() => router.push("/booking")}
                className="text-sky-500 font-bold hover:underline"
              >
                Buat pesanan pertamamu sekarang
              </button>
            </div>
          ) : (
            /* --- LIST BOOKING --- */
            <div className="space-y-6">
              {bookings.map((booking, index) => (
                <motion.div
                  key={booking.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-sky-500/10 hover:shadow-md transition-shadow"
                >
                  {/* Bagian Atas: Service & Status */}
                  <div className="flex flex-col md:flex-row justify-between md:items-start mb-4 gap-2">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">
                        {booking.service}
                      </h3>
                      <p className="text-sm font-bold text-sky-500 mt-1">
                         {getStatusLabel(booking.status)}
                      </p>
                      <p className="text-xs text-slate-400 uppercase font-bold tracking-wider mt-1">
                        ORDER #{booking.id}
                      </p>
                    </div>
                    
                    {/* Badge Status */}
                    <div className="self-start">
                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide border ${getStatusColor(booking.status)}`}>
                        {booking.status.replace('_', ' ')}
                        </span>
                    </div>
                  </div>

                  {/* Bagian Tengah: Detail Info */}
                  <div className="grid md:grid-cols-2 gap-4 text-sm text-slate-600 border-t border-dashed border-sky-500/20 pt-4">
                    
                    {/* Detail Laundry (Menggantikan Detail Sepatu) */}
                    <div>
                      <p className="text-slate-400 text-xs mb-1 font-bold uppercase tracking-wider">Detail Laundry</p>
                      <p className="font-bold text-slate-800 text-base">
                        {booking.weight ? `${booking.weight} Kg` : "Berat belum diinput"}
                      </p>
                      <p className="text-xs text-slate-500">
                        Estimasi Berat Pakaian
                      </p>
                    </div>

                    {/* Jadwal Pickup */}
                    <div>
                      <p className="text-slate-400 text-xs mb-1 font-bold uppercase tracking-wider">Jadwal Pickup</p>
                      <p className="font-medium text-slate-800">
                         {new Date(booking.pickup_date).toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}
                      </p>
                      <p className="text-xs text-slate-500">
                         Jam: {booking.pickup_time}
                      </p>
                    </div>

                    {/* Alamat */}
                    <div className="md:col-span-2">
                       <p className="text-slate-400 text-xs mb-1 font-bold uppercase tracking-wider">Alamat Jemput / Antar</p>
                       <p className="font-medium bg-[#F8FAFC] p-2 rounded-lg border border-sky-500/10 text-slate-700">
                        {booking.pickup_address}
                       </p>
                    </div>

                    {/* Catatan */}
                    {booking.notes && (
                      <div className="md:col-span-2 bg-yellow-50 p-2 rounded-lg text-xs">
                        <span className="font-bold text-yellow-700">Catatan:</span> <span className="text-yellow-800">{booking.notes}</span>
                      </div>
                    )}
                    
                    {/* Total Harga */}
                    {booking.total_price && (
                        <div className="md:col-span-2 flex justify-between items-center border-t border-sky-500/10 pt-2 mt-1">
                            <span className="font-bold text-slate-400">Total Biaya</span>
                            <span className="font-bold text-sky-600 text-lg">
                                Rp {Number(booking.total_price).toLocaleString("id-ID")}
                            </span>
                        </div>
                    )}

                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}