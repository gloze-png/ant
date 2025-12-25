"use client";

import { motion } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Discover the Project",
    description:
      "Our IT consultants collaborate with your team to fully understand your unique needs.",
  },
  {
    step: "02",
    title: "Strategy Development",
    description:
      "We design a tailored strategy that aligns technology with your business goals.",
  },
  {
    step: "03",
    title: "Implementation the Solution",
    description:
      "Our IT consultants collaborate with your team to fully understand your unique needs.",
  },
  {
    step: "04",
    title: "Monitoring Progress",
    description:
      "We continuously monitor performance, optimize processes, and ensure long-term success.",
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 60 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function WorkProcess() {
  return (
    <section className="relative bg-[#0f001a] text-white py-24 px-6 md:px-12 overflow-hidden">
      {/* Brand glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,#6B2FA033,transparent_60%)]" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl mb-20"
      >
        <div className="flex items-center gap-3 text-sm tracking-widest text-white mb-4">
          <span>WORK PROCESS</span>
          <span className="flex gap-1">
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="w-2 h-2 rounded-full bg-white" />
            <span className="w-2 h-2 rounded-full bg-white" />
          </span>
        </div>

        <h2 className="text-4xl md:text-5xl font-bold leading-tight">
          See The Value In <br />
          Our IT Consulting Solutions
        </h2>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Horizontal connector (desktop) */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="hidden lg:block absolute top-1/2 left-0 right-0 h-[2px] origin-left
          bg-[linear-gradient(135deg,#F39A3D,#6A3A2C,#6B2FA0,#3B1F5E)]"
        />

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative">
          {steps.map((item, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              whileHover={{
                y: -12,
                boxShadow: "0 25px 50px rgba(107,47,160,0.25)",
              }}
              className="relative bg-black rounded-2xl border border-white/15 p-8 min-h-[360px]"
            >
              {/* Step indicator */}
              <motion.div
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="mb-10"
              >
                <span
                  className="text-6xl font-extrabold bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(135deg,#F39A3D,#6A3A2C,#6B2FA0,#3B1F5E)",
                  }}
                >
                  {item.step}
                </span>
                <span className="ml-2 text-sm text-white/50">Step</span>
              </motion.div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-4">
                {item.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {item.description}
              </p>

              {/* Timeline node */}
              <span
                className="hidden lg:block absolute -top-3 left-1/2 -translate-x-1/2
                w-4 h-4 rounded-full"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg,#F39A3D,#6A3A2C,#6B2FA0,#3B1F5E)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="mt-20 flex justify-end"
      >
        <button className="group flex items-center gap-3 text-sm font-medium">
          Get Started
          <span
            className="w-9 h-9 flex items-center justify-center rounded-full border
            border-white/30 group-hover:border-purple-500 transition"
          >
            →
          </span>
        </button>
      </motion.div>
    </section>
  );
}
