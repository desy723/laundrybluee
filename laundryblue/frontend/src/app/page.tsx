"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function HomePage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Animasi variants dengan tipe yang benar untuk Framer Motion
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
    }
  };

  const slideInLeft = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
    }
  };

  const slideInRight = {
    hidden: { opacity: 0, x: 30 },
    visible: { 
      opacity: 1, 
      x: 0,
    }
  };

  // Stagger container
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
    }
  };

  // Card animation
  const cardAnimation = {
    hidden: { 
      opacity: 0, 
      y: 40,
      scale: 0.95 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
    }
  };

  return (
    <div className="space-y-28">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-blue-50/60 via-cyan-50/40 to-slate-50/50 overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 py-28 grid md:grid-cols-2 gap-14 items-center">
          <motion.div
            initial="hidden"
            animate={isMounted ? "visible" : "hidden"}
            variants={slideInLeft}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.h1 
              className="text-5xl md:text-6xl font-extrabold leading-tight text-[#1e293b]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
            >
              Premium Laundry
              <motion.span 
                className="block text-[#00a8cc]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              >
                Cleaning WebApp
              </motion.span>
            </motion.h1>
            
            <motion.p
              className="text-lg md:text-xl text-[#1e293b] max-w-2xl"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8, ease: "easeOut" }}
            >
              Layanan cuci, perawatan, dan restorasi pakaian & kain profesional dengan sistem booking online & pickup delivery.
            </motion.p>
            
            <motion.div 
              className="mt-8 flex gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
            >
              <Link
                href="/booking"
                className="rounded-2xl bg-[#00a8cc] px-7 py-3 font-semibold text-white hover:bg-[#0081a7] transition-all duration-300 hover:shadow-lg hover:shadow-[#00a8cc]/30"
              >
                Book Sekarang
              </Link>
              <Link
                href="/services"
                className="rounded-2xl border border-[#00a8cc]/40 px-7 py-3 font-semibold text-[#1e293b] hover:bg-[#00a8cc]/10 transition-all duration-300 hover:shadow-md"
              >
                Lihat Layanan
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden"
            animate={isMounted ? "visible" : "hidden"}
            variants={slideInRight}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
            className="h-134 rounded-3xl overflow-hidden flex items-center justify-center"
          >
            <Image
              src="/hero_image.jpg"
              alt="Premium Shoe Cleaning Service"
              width={600}
              height={400}
              className="w-full h-full object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* PACKAGES SECTION */}
      <section className="bg-gradient-to-br from-blue-50/50 via-cyan-50/40 to-blue-50/30 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-14">
          {/* HEADER */}
          <motion.div 
            className="flex items-center justify-between"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeInUp}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div>
              <motion.h2 
                className="text-2xl sm:text-3xl font-extrabold text-[#1e293b]"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                Paket & Harga
              </motion.h2>
              <motion.p 
                className="mt-1 text-xs sm:text-sm text-[#475569]"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
              >
                Beberapa layanan favorit pelanggan
              </motion.p>
            </div>

            <motion.a
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-full border border-[#00a8cc] px-4 py-2 text-sm font-semibold text-[#00a8cc] transition-all duration-300"
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              whileHover={{ 
                scale: 1.05,
                backgroundColor: "#00a8cc",
                color: "#ffffff",
                transition: { duration: 0.3 }
              }}
            >
              Lihat Detail
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 2,
                  ease: "easeInOut"
                }}
              >
                →
              </motion.span>
            </motion.a>
          </motion.div>

          {/* CARDS GRID */}
          <motion.div 
            className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-8" 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
          >
            {[
              { title: "Cleaning", price: "25K" },
              { title: "Deep Clean", price: "30K", popular: true },
              { title: "Whitening", price: "35K" },
              { title: "Unyellowing", price: "45K" },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                variants={cardAnimation}
                transition={{ 
                  delay: index * 0.1,
                  duration: 0.6,
                  ease: "easeOut"
                }}
                whileHover={{ 
                  y: -6,
                  boxShadow: "0 12px 24px rgba(0, 168, 204, 0.15)",
                  transition: { 
                    duration: 0.4,
                    ease: "easeInOut"
                  }
                }}
                className={`relative rounded-2xl bg-white p-8 text-center border-2 transition-all duration-300 cursor-pointer overflow-visible mt-4 ${
                  item.popular
                    ? "border-[#00a8cc] shadow-md shadow-[#00a8cc]/10"
                    : "border-[#00a8cc]/20"
                }`}
              >
                {/* Badge MOST POPULAR */}
                {item.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                    <motion.span 
                      className="inline-block rounded-full bg-gradient-to-r from-[#00a8cc] to-[#00b4d8] px-4 py-1.5 text-xs font-bold text-white shadow-lg"
                      initial={{ scale: 0, y: -10 }}
                      animate={{ scale: 1, y: 0 }}
                      transition={{ 
                        delay: 0.5, 
                        type: "spring",
                        stiffness: 300,
                        damping: 15
                      }}
                      whileHover={{ 
                        scale: 1.05,
                        boxShadow: "0 8px 16px rgba(0, 168, 204, 0.3)"
                      }}
                    >
                      ⭐ MOST POPULAR
                    </motion.span>
                  </div>
                )}
                
                {/* Background shimmer effect on hover */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-[#00a8cc]/5 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
                
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <h3 className="text-3xl md:text-4xl font-extrabold text-[#1e293b]">
                    {item.price}
                  </h3>
                </motion.div>
                
                <motion.p 
                  className="mt-3 text-sm font-semibold text-[#1e293b]"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 + (index * 0.1), duration: 0.6, ease: "easeOut" }}
                >
                  {item.title}
                </motion.p>

                {/* Decorative dots */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <motion.span
                      key={i}
                      className="w-1 h-1 rounded-full bg-[#00a8cc]/30"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ 
                        delay: 0.6 + (index * 0.1) + (i * 0.1),
                        duration: 0.4,
                        ease: "easeOut"
                      }}
                    />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* TESTIMONIALS (SUDAH MENGGUNAKAN MOTION.SECTION) */}
      <motion.section 
        className="mx-auto max-w-7xl px-6 overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
      >
        <motion.h2 
          className="text-center text-5xl font-extrabold text-[#1e293b]"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Testimoni LauBlue
        </motion.h2>
        
        <motion.div 
          className="mt-14 grid gap-8 md:grid-cols-3"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {[1, 2, 3].map((i, index) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ 
                delay: index * 0.2,
                duration: 0.6,
                ease: "easeOut"
              }}
              whileHover={{ 
                y: -5,
                boxShadow: "0 15px 30px rgba(0, 168, 204, 0.1)",
                transition: { duration: 0.3, ease: "easeInOut" }
              }}
              className="rounded-3xl bg-[#f8fafc] p-8 border border-sky-500/20 cursor-pointer"
            >
              <p className="text-sm text-slate-600">
                "Pakaian saya jadi seperti baru lagi. Pelayanan cepat dan profesional!"
              </p>
              <p className="mt-4 font-bold text-sky-500">Customer {i}</p>
              <div className="mt-2 text-xs text-sky-600 font-bold tracking-wider">
                ★★★★★
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.section>

      {/* CTA */}
      <motion.section 
        className="bg-gradient-to-r from-[#00a8cc] via-[#00b4d8] to-[#0096b4] overflow-hidden"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      >
        <div className="mx-auto max-w-7xl px-6 py-20 text-center">
          <motion.h2 
            className="text-4xl font-extrabold text-white"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            Siap Bersihin Pakaian Favoritmu?
          </motion.h2>
          
          <motion.p 
            className="mt-4 text-blue-50/90 text-xl"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
          >
            Booking sekarang dan nikmati layanan pickup & delivery
          </motion.p>
          
          <div className="mt-8">
            <motion.div
              whileHover={{ 
                scale: 1.05,
                transition: { duration: 0.3, ease: "easeInOut" }
              }}
              whileTap={{ scale: 0.98 }}
              className="inline-block"
            >
              <Link
                href="/booking"
                className="inline-block rounded-2xl bg-white px-8 py-3 font-bold text-[#00a8cc] hover:bg-blue-50 hover:shadow-xl transition-all duration-300"
              >
                Booking Sekarang
              </Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}