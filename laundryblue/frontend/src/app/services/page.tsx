"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

const services = [
  {
    title: "Deep Cleaning",
    desc: "Pembersihan menyeluruh pada seluruh serat kain pakaian untuk mengembalikan kecerahan dan kesegaran maksimal.",
    icon: "🧼",
  },
  {
    title: "Deep Clean Express",
    desc: "Solusi cuci cepat kilat untuk pakaian kotor dengan hasil bersih maksimal dalam waktu singkat.",
    icon: "⚡",
  },
  {
    title: "Whitening",
    desc: "Treatment khusus untuk memutihkan kembali pakaian putih yang sudah mulai kusam atau menguning.",
    icon: "✨",
  },
  {
    title: "Unyellowing",
    desc: "Menghilangkan noda membandel akibat oksidasi kekuningan pada kerah, ketiak, maupun lipatan kain.",
    icon: "🧪",
  },
  {
    title: "Repaint",
    desc: "Restorasi pewarnaan kain khusus untuk pakaian kesayangan yang warnanya sudah pudar agar tampak pekat seperti baru.",
    icon: "🎨",
  },
  {
    title: "Reglue & Repair",
    desc: "Perbaikan minor pada kancing yang lepas, jahitan robek, atau aksesori pakaian agar siap dipakai kembali.",
    icon: "🧷",
  },
];

// Animasi variants
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardAnimation = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

const imageAnimation = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1 }
};

export default function ServicesPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <section className="bg-gradient-to-br from-blue-50/60 via-cyan-50/40 to-blue-50/20">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:py-16 md:py-20">

        {/* HERO */}
        <motion.div 
          className="text-center max-w-2xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={fadeInUp}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <motion.span 
            className="inline-block rounded-full bg-[#00a8cc]/10 px-4 py-1.5 text-xs font-bold text-[#00a8cc] tracking-wider uppercase"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            Layanan Kami
          </motion.span>
          
          <motion.h1 
            className="mt-4 text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#1e293b] tracking-tight leading-tight"
            variants={fadeInUp}
            transition={{ delay: 0.1, duration: 0.6, ease: "easeOut" }}
          >
            Perawatan Pakaian & Kain <span className="text-[#00a8cc]">Profesional</span>
          </motion.h1>
          
          <motion.p 
            className="mt-4 text-sm sm:text-base text-slate-500 font-medium leading-relaxed"
            variants={fadeInUp}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
          >
            Setiap pakaian diperlakukan secara khusus oleh tim berpengalaman 
            menggunakan metode laundry terbaik, detergen ramah lingkungan, dan standar higienis tinggi.
          </motion.p>
        </motion.div>

        {/* GRID SERVICES */}
        <motion.div 
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          ref={ref}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              variants={cardAnimation}
              transition={{ 
                delay: index * 0.1,
                duration: 0.5,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -8,
                boxShadow: "0 20px 40px rgba(0, 168, 204, 0.12)",
                transition: { duration: 0.3, ease: "easeInOut" }
              }}
              className="rounded-2xl border border-slate-200/60 bg-white p-6 hover:border-[#00a8cc] transition-all duration-300 cursor-pointer overflow-hidden relative"
            >
              {/* Icon dengan animasi */}
              <motion.div 
                className="text-3xl mb-4"
                whileHover={{ 
                  scale: 1.2,
                  rotate: 5,
                  transition: { duration: 0.3 }
                }}
              >
                {item.icon}
              </motion.div>
              
              {/* Title dengan animasi underline */}
              <motion.h3 
                className="mt-4 text-lg font-bold text-[#1e293b] relative inline-block"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                {item.title}
                <motion.span 
                  className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#00a8cc]"
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.3 }}
                />
              </motion.h3>
              
              {/* Description */}
              <motion.p 
                className="mt-2 text-sm text-slate-500 leading-relaxed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 + (index * 0.1), duration: 0.5 }}
              >
                {item.desc}
              </motion.p>

              {/* Decorative corner accent */}
              <motion.div 
                className="absolute top-0 right-0 w-8 h-8 overflow-hidden"
                whileHover={{ width: "100%", height: "100%" }}
                transition={{ duration: 0.4 }}
              >
                <div className="absolute top-0 right-0 w-16 h-16 bg-[#00a8cc]/5 transform rotate-45 translate-x-8 -translate-y-8" />
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* BEFORE AFTER */}
        <motion.div 
          className="mt-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInUp}
          transition={{ duration: 0.6 }}
        >
          <motion.h2 
            className="text-center text-2xl sm:text-3xl font-extrabold text-[#1e293b]"
            variants={fadeInUp}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            Before & After
          </motion.h2>
          
          <motion.p 
            className="mt-3 text-center text-sm text-slate-500 font-medium"
            variants={fadeInUp}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Hasil nyata dari kualitas pengerjaan Laundry Blue
          </motion.p>

          <motion.div 
            className="mt-8 grid gap-6 sm:grid-cols-2 md:grid-cols-3"
            variants={staggerContainer}
            transition={{ staggerChildren: 0.2 }}
          >
            {/* Gambar 1 */}
            <motion.div
              variants={imageAnimation}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
              }}
              transition={{ duration: 0.4 }}
              className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 cursor-pointer"
            >
              <div className="relative w-full h-64 sm:h-72 md:h-80">
                <Image
                  src="/before_after1.jpg"
                  alt="Contoh hasil laundry pakaian 1"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <motion.div 
                  className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300"
                  whileHover={{ backgroundColor: "rgba(0,0,0,0.2)" }}
                />
                <motion.div 
                  className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 opacity-0 translate-y-4 transition-all duration-300 hover:opacity-100"
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  <p className="text-xs font-semibold text-[#1e293b]">Before → After</p>
                  <p className="text-xs text-slate-500 mt-1">Deep Cleaning Treatment</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Gambar 2 */}
            <motion.div
              variants={imageAnimation}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
              }}
              transition={{ delay: 0.1, duration: 0.4 }}
              className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 cursor-pointer"
            >
              <div className="relative w-full h-64 sm:h-72 md:h-80">
                <Image
                  src="/before_after2.jpg"
                  alt="Contoh hasil laundry pakaian 2"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <motion.div 
                  className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300"
                  whileHover={{ backgroundColor: "rgba(0,0,0,0.2)" }}
                />
                <motion.div 
                  className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 opacity-0 translate-y-4 transition-all duration-300 hover:opacity-100"
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  <p className="text-xs font-semibold text-[#1e293b]">Before → After</p>
                  <p className="text-xs text-slate-500 mt-1">Whitening & Premium Wash</p>
                </motion.div>
              </div>
            </motion.div>

            {/* Gambar 3 */}
            <motion.div
              variants={imageAnimation}
              whileHover={{ 
                scale: 1.03,
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)"
              }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="rounded-xl overflow-hidden bg-slate-100 border border-slate-200/60 cursor-pointer"
            >
              <div className="relative w-full h-64 sm:h-72 md:h-80">
                <Image
                  src="/before_after3.jpg"
                  alt="Contoh hasil laundry pakaian 3"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <motion.div 
                  className="absolute inset-0 bg-black/0 hover:bg-black/20 transition-all duration-300"
                  whileHover={{ backgroundColor: "rgba(0,0,0,0.2)" }}
                />
                <motion.div 
                  className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-lg p-3 opacity-0 translate-y-4 transition-all duration-300 hover:opacity-100"
                  whileHover={{ opacity: 1, y: 0 }}
                >
                  <p className="text-xs font-semibold text-[#1e293b]">Before → After</p>
                  <p className="text-xs text-slate-500 mt-1">Complete Garment Restoration</p>
                </motion.div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div 
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link
              href="/booking"
              className="inline-block rounded-full bg-[#00a8cc] px-8 py-3 text-sm font-bold text-white hover:bg-[#0096b4] transition-all duration-300 shadow-lg hover:shadow-xl hover:shadow-[#00a8cc]/20"
            >
              Booking Sekarang
            </Link>
          </motion.div>
          
          {/* Ornamen Titik-Titik Animasi Biru */}
          <motion.div 
            className="mt-6 flex justify-center gap-2"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
          >
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="w-1.5 h-1.5 rounded-full bg-[#00a8cc]/40"
                animate={{ 
                  scale: [1, 1.5, 1],
                  opacity: [0.4, 1, 0.4]
                }}
                transition={{ 
                  repeat: Infinity,
                  duration: 1.5,
                  delay: i * 0.1
                }}
              />
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}