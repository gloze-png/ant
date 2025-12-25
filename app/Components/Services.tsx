"use client";

import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

type Service = {
  title: string;
  description: string;
  icon: string;
};

const services: Service[] = [
  {
    title: "Technology Innovation",
    description: "We design and build modern digital solutions.",
    icon: "mdi:lightbulb-on-outline",
  },
  {
    title: "Market Trends Analysis",
    description: "Data-driven insights to stay ahead of competition.",
    icon: "mdi:chart-line",
  },
  {
    title: "Business Development",
    description: "Scalable strategies for sustainable growth.",
    icon: "mdi:briefcase-outline",
  },
  {
    title: "Market Penetration",
    description: "Expand your reach with smart execution.",
    icon: "mdi:target-arrow",
  },
  {
    title: "Business Consulting",
    description: "Expert guidance for transformation.",
    icon: "mdi:account-tie-outline",
  },
];

// Duplicate for infinite scroll illusion
const loopedServices = [...services, ...services];

export default function Service() {
  return (
    <section className="relative py-28 px-4 md:px-[8%] xl:px-[12%] bg-[#0f001a] overflow-hidden">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-300/30 blur-[160px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-300/30 blur-[160px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-3xl mx-auto mb-20"
      >
        <div className="flex justify-center items-center gap-3 text-sm tracking-widest text-white mb-4">
          <span className="w-2 h-2 rounded-full bg-white" />
          <span>EMPOWERING</span>
          <span className="w-2 h-2 rounded-full bg-white" />
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
          Your Business Growth Through <br /> IT Solutions
        </h2>
      </motion.div>

      {/* Auto-scroll carousel */}
      <motion.div
        className="flex gap-8"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: 30,
          ease: "linear",
          repeat: Infinity,
        }}
      >
        {loopedServices.map((service, index) => (
          <motion.div
            key={index}
            initial={{ y: 0 }}
            animate={{ y: [0, -12, 0] }} // wave motion
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: index * 0.3,
              ease: "easeInOut",
            }}
            whileHover={{
              y: -20,
              boxShadow: "0 30px 60px rgba(99,102,241,0.25)",
            }}
            className="min-w-[260px] bg-white border border-purple-400 rounded-3xl p-6 transition"
          >
            {/* Icon */}
            <div className="w-14 h-14 mb-6 rounded-2xl flex items-center justify-center bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white">
              <Icon icon={service.icon} width={28} height={28} />
            </div>

            {/* Content */}
            <h3 className="text-lg font-semibold text-black mb-2">
              {service.title}
            </h3>
            <p className="text-sm text-gray-600">
              {service.description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer text */}
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center text-white max-w-3xl mx-auto mt-20"
      >
        We are web designers, developers, project managers, and digital marketing
        professionals dedicated to building competitive solutions using modern
        technology.
      </motion.p>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="flex justify-center mt-10"
      >
        <button className="px-10 py-4 rounded-full font-semibold text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:opacity-90 transition">
          Competitive
        </button>
      </motion.div>
    </section>
  );
}
