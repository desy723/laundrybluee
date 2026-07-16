"use client";

import type React from "react";
import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { authApi, bookingApi, servicesApi } from "@/lib/api";
import { toast } from "react-hot-toast";

declare global {
  interface Window {
    snap: any;
  }
}

const DELIVERY_FEE = 15000;

interface ServiceData {
  id: number;
  name?: string;         // Menggunakan opsional untuk mengantisipasi perbedaan struktur kolom
  service_name?: string; // Antisipasi kolom penamaan di database backend
  price: number | string;
}

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const serviceFromUrl = searchParams.get("service");

  const [services, setServices] = useState<ServiceData[]>([]);
  const [useDelivery, setUseDelivery] = useState(true);
  const [loading, setLoading] = useState(false);
  const [loadingServices, setLoadingServices] = useState(true);

  // State Form Lengkap (Telah disesuaikan hanya menggunakan berat)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    pickup_address: "",
    weight: "", // Menyimpan berat laundry
    pickup_date: "",
    pickup_time: "",
    service: "",
    price: 0,
    notes: "",
  });

  // Auth Check
  useEffect(() => {
    if (!authApi.isAuthenticated()) {
      router.push("/login");
    } else {
      const user = authApi.getUser();
      if (user) {
        setFormData((prev) => ({
          ...prev,
          name: user.name || "",
          phone: user.phone || "",
        }));
      }
    }
  }, [router]);

  // Fetch Services
  useEffect(() => {
    const initBookingData = async () => {
      try {
        const response = await servicesApi.getAll(); 
        const data = Array.isArray(response) ? response : response?.data || [];
        setServices(data);

        if (serviceFromUrl && data.length > 0) {
          const preSelected = data.find((s: ServiceData) => {
            const currentName = s.name || s.service_name || "";
            return currentName.toLowerCase() === serviceFromUrl.toLowerCase();
          });
          
          if (preSelected) {
            const actualName = preSelected.name || preSelected.service_name || "";
            setFormData((prev) => ({
              ...prev,
              service: actualName,
              price: Number(preSelected.price), 
            }));
            toast.success(`Paket "${actualName}" terpilih!`);
          }
        }
      } catch (error) {
        console.error("Gagal load layanan", error);
        toast.error("Gagal memuat daftar layanan");
      } finally {
        setLoadingServices(false);
      }
    };

    initBookingData();
  }, [serviceFromUrl]);

  // Handle Input
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    if (name === "service") {
      const selectedService = services.find((s) => {
        const currentName = s.name || s.service_name || "";
        return currentName === value;
      });
      
      setFormData((prev) => ({
        ...prev,
        service: value,
        price: selectedService ? Number(selectedService.price) : 0, 
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const totalEstimation = Number(formData.price) + (useDelivery ? DELIVERY_FEE : 0);

  // Submit Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (!formData.service) {
      toast.error("Mohon pilih layanan terlebih dahulu");
      setLoading(false);
      return;
    }

    const finalPrice = Math.round(totalEstimation);

    // Payload dikirim menggunakan key weight (berat) ke backend
    const payload = {
      service: formData.service,
      weight: Number(formData.weight),
      pickup_address: useDelivery ? formData.pickup_address : "Drop di Toko (Self Service)",
      pickup_date: formData.pickup_date,
      pickup_time: formData.pickup_time,
      notes: formData.notes,
      total_price: finalPrice, 
    };

    try {
      const response = await bookingApi.create(payload);

      if (response.token) {
        if (window.snap) {
          window.snap.pay(response.token, {
            onSuccess: async function (result: any) {
              toast.success("Pembayaran Berhasil! Pesanan diproses.");
              await bookingApi.updatePaymentStatus(response.bookingId);
              router.push("/my-bookings");
            },
            onPending: function (result: any) {
              toast("Menunggu pembayaran...", { icon: "⏳" });
              router.push("/my-bookings");
            },
            onError: function (result: any) {
              toast.error("Pembayaran Gagal.");
              setLoading(false);
            },
            onClose: function () {
              toast.error("Kamu menutup pembayaran.");
              setLoading(false);
            },
          });
        } else {
          toast.error("Script pembayaran belum siap. Refresh halaman.");
          setLoading(false);
        }
      } else {
        throw new Error("Gagal mendapatkan token pembayaran");
      }

    } catch (error: any) {
      console.error(error);
      toast.error(error.message || "Terjadi kesalahan sistem");
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen md:h-screen bg-white flex flex-col md:flex-row font-sans md:overflow-hidden text-[#1e293b]">
      
      {/* BAGIAN KIRI: BRANDING */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-5/12 bg-slate-50 p-8 md:p-16 flex flex-col justify-center relative md:h-full z-10 border-r border-slate-100"
      >
         <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
         <div className="absolute bottom-0 left-0 w-64 h-64 bg-sky-500/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

        <div className="relative z-10 max-w-md mx-auto md:mx-0">
            <span className="inline-block px-4 py-2 rounded-full bg-sky-50 text-sky-600 text-sm font-bold mb-6 border border-sky-100">
                Laundry Blue
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mb-2">
                Booking Layanan
            </h1>
            <h1 className="text-4xl md:text-5xl font-extrabold text-sky-500 leading-tight mb-6">
                Cuci & Perawatan <br/> Pakaian Celana
            </h1>

            <p className="text-slate-600 text-lg mb-10 leading-relaxed">
                Percayakan sepatu favoritmu kepada tim profesional kami. Proses mudah, cepat, dan bisa pickup & delivery langsung ke rumah.
            </p>

            <ul className="space-y-5">
                {[
                    "Deep Cleaning & Treatment Profesional",
                    "Layanan Fleksibel sesuai Kebutuhan",
                    "Pickup & Delivery Aman"
                ].map((text, idx) => (
                    <li key={idx} className="flex items-center gap-4 text-slate-700 font-medium text-lg">
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-sky-500 flex items-center justify-center shadow-lg shadow-sky-500/20">
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
                            </svg>
                        </div>
                        {text}
                    </li>
                ))}
            </ul>
        </div>
      </motion.div>

      {/* BAGIAN KANAN: FORM BOOKING */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full md:w-7/12 bg-white md:h-full md:overflow-y-auto"
      >
        <div className="p-4 md:p-12 lg:p-16">
            <div className="max-w-xl mx-auto bg-white p-6 md:p-10 rounded-3xl shadow-xl shadow-slate-100 border border-slate-100">
            
            <div className="md:hidden mb-6 text-center">
                <h2 className="text-2xl font-bold text-slate-800">Isi Form Pemesanan</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* 1. Pilih Layanan */}
                <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Pilih Layanan</label>
                    {loadingServices ? (
                        <div className="h-12 bg-slate-100 rounded-xl animate-pulse" />
                    ) : (
                        <div className="relative">
                            <select
                                name="service"
                                value={formData.service}
                                onChange={handleChange}
                                required
                                className="w-full appearance-none rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-800 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none font-semibold transition-all cursor-pointer"
                            >
                                <option value="" disabled>-- Pilih Paket --</option>
                                {services.map((svc) => {
                                  const serviceName = svc.name || svc.service_name || "Paket Tanpa Nama";
                                  return (
                                    <option key={svc.id} value={serviceName}>
                                      {serviceName}
                                    </option>
                                  );
                                })}
                            </select>
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-sky-500">▼</div>
                        </div>
                    )}
                    
                    {/* Rincian Harga */}
                    <div className="bg-sky-50/40 p-4 rounded-xl border border-sky-100/60 flex flex-col gap-2 mt-2">
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Harga Paket</span>
                            <span className="font-mono">
                              Rp {Number(formData.price).toLocaleString('id-ID')}
                            </span>
                        </div>
                        {useDelivery && (
                        <div className="flex justify-between text-sm text-slate-600">
                            <span>Biaya Antar Jemput</span>
                            <span className="font-mono">Rp {DELIVERY_FEE.toLocaleString("id-ID")}</span>
                        </div>
                        )}
                        <div className="flex justify-between items-center pt-2 mt-1 border-t border-sky-100">
                            <span className="font-bold text-slate-800">Total Estimasi</span>
                            <span className="text-xl font-bold text-sky-600">Rp {totalEstimation.toLocaleString("id-ID")}</span>
                        </div>
                    </div>
                </div>

                {/* 2. Data Diri */}
                <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Nama</label>
                    <input
                    name="name" value={formData.name} onChange={handleChange}
                    className="w-full border-b-2 border-slate-200 py-2 focus:border-sky-500 outline-none bg-transparent transition-colors font-medium text-slate-800"
                    placeholder="Nama Kamu" required
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">WhatsApp</label>
                    <input
                    name="phone" value={formData.phone} onChange={handleChange}
                    className="w-full border-b-2 border-slate-200 py-2 focus:border-sky-500 outline-none bg-transparent transition-colors font-medium text-slate-800"
                    placeholder="08..." required
                    />
                </div>
                </div>

                {/* 3. Detail Laundry (Hanya Berat) */}
                <div className="bg-slate-50/50 p-5 rounded-2xl border border-slate-100 space-y-4">
                    <div className="flex items-center gap-2 mb-2 border-b border-slate-200 pb-2">
                        <span className="text-lg text-sky-500">❄️</span>
                        <h3 className="font-bold text-slate-800">Detail Laundry</h3>
                    </div>
                    
                    <div>
                        <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Berat Laundry (Kg)</label>
                        <div className="relative flex items-center">
                            <input
                                type="number"
                                name="weight"
                                min="1"
                                step="0.1"
                                required
                                placeholder="Contoh: 3"
                                className="w-full bg-white border border-slate-200 rounded-lg pl-4 pr-12 py-2.5 text-sm focus:border-sky-500 outline-none text-slate-800 font-medium"
                                value={formData.weight}
                                onChange={handleChange}
                            />
                            <span className="absolute right-4 text-xs font-bold text-slate-400">Kg</span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1">
                          *Masukkan estimasi berat laundry pakaian atau celana kamu.
                        </p>
                    </div>
                </div>

                {/* 4. Delivery Toggle */}
                <div className="p-4 rounded-xl border border-sky-100 bg-sky-50/30 flex items-start gap-3 cursor-pointer hover:bg-sky-50 transition-colors" onClick={() => setUseDelivery(!useDelivery)}>
                <input
                    type="checkbox"
                    id="useDelivery"
                    checked={useDelivery}
                    onChange={() => {}} 
                    className="mt-1 h-5 w-5 accent-sky-500 cursor-pointer"
                />
                <label htmlFor="useDelivery" className="text-sm text-slate-800 cursor-pointer pointer-events-none">
                    <span className="font-bold block text-sky-800">Gunakan Layanan Antar Jemput</span>
                    <span className="text-xs text-sky-600/80">Kurir kami akan menjemput Laundrymu (+Rp {DELIVERY_FEE.toLocaleString("id-ID")})</span>
                </label>
                </div>

                {useDelivery && (
                <motion.div 
                    initial={{ opacity: 0, height: 0 }} 
                    animate={{ opacity: 1, height: "auto" }}
                    className="overflow-hidden"
                >
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Alamat Lengkap</label>
                    <textarea
                    name="pickup_address" value={formData.pickup_address} onChange={handleChange}
                    rows={2}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 outline-none resize-none text-slate-800 bg-slate-50/30"
                    placeholder="Nama jalan, nomor rumah, patokan..." 
                    required={useDelivery}
                    />
                </motion.div>
                )}

                {/* 5. Jadwal */}
                <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Tanggal Pickup</label>
                    <input
                    type="date" name="pickup_date" value={formData.pickup_date} onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:border-sky-500 outline-none cursor-pointer text-slate-800 bg-slate-50/30"
                    required
                    />
                </div>
                <div>
                    <label className="text-xs font-bold text-slate-500 uppercase mb-1 block">Jam Pickup</label>
                    <input
                    type="time" name="pickup_time" value={formData.pickup_time} onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 focus:border-sky-500 outline-none cursor-pointer text-slate-800 bg-slate-50/30"
                    required
                    />
                </div>
                </div>

                {/* 6. Tombol Aksi */}
                <div className="pt-2">
                    <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-sky-500 text-white font-bold py-4 rounded-xl hover:bg-sky-600 transition-all shadow-lg shadow-sky-500/20 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center gap-2 transform active:scale-[0.98]"
                    >
                    {loading ? (
                        <>
                            <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                            <span>Memproses...</span>
                        </>
                    ) : (
                        <>
                        <span>Booking Sekarang</span>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </>
                    )}
                    </button>
                    <p className="text-center text-xs text-slate-400 mt-4">
                        Pembayaran aman & terverifikasi oleh Midtrans
                    </p>
                </div>

            </form>
            </div>
        </div>
      </motion.div>
    </div>
  );
}