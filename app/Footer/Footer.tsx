"use client";

import React from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";

const Footer: React.FC = () => {
  return (
    <footer className="relative bg-primary text-white pt-10 pb-5 px-[2%] md:px-[8%] xl:px-[12%] overflow-hidden">
      {/* Floating Gradient Blobs */}
      <div className="absolute inset-0 -z-10">
        <motion.div
          className="w-[200%] h-[200%] bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 rounded-full filter blur-3xl absolute"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
          style={{ top: "-50%", left: "-50%" }}
        />
        <motion.div
          className="w-[150%] h-[150%] bg-gradient-to-r from-pink-400 via-red-400 to-yellow-400 opacity-20 rounded-full filter blur-2xl absolute"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 90, ease: "linear" }}
          style={{ top: "-30%", left: "-20%" }}
        />
      </div>

      <div className="max-w-7xl mx-auto border-t border-gray-600">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10 py-10">
          {/* Information */}
          <div>
            <h3 className="text-white text-2xl font-semibold mb-3">Information</h3>
            <p className="text-white">
              From the moment our company was founded, we have helped our clients find
              exceptional solutions <strong>for their businesses.</strong>
            </p>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="text-white text-2xl font-semibold mb-3">Get in Touch</h3>
            <p className="text-white mb-1">Abuja, Nigeria</p>
            <p className="text-white mb-1">+2349061273901</p>
            <p className="text-white">info@antlinc.com</p>

            {/* Social Icons */}
            <div className="flex gap-4 mt-4">
              {["facebook", "twitter", "instagram", "linkedin"].map((name) => (
                <a
                  href="/"
                  key={name}
                  className="hover:text-indigo-400 transition-colors duration-300"
                >
                  <Icon
                    icon={
                      name === "facebook"
                        ? "ri:facebook-fill"
                        : name === "twitter"
                        ? "ri:twitter-fill"
                        : name === "instagram"
                        ? "mdi:instagram"
                        : "ri:linkedin-fill"
                    }
                    width={24}
                    height={24}
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Placeholder / Creative Section */}
          <div className="flex flex-col justify-center items-start lg:items-end">
            <h3 className="text-white text-2xl font-semibold mb-3">Join Our Journey</h3>
            <p className="text-white mb-3 max-w-sm">
              Stay updated with our latest projects, insights, and digital solutions.
            </p>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-md transition"
            >
              Back to Top
            </button>
          </div>
        </div>

        <hr className="border-gray-700 mb-6" />

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-white text-sm">
            © {new Date().getFullYear()}{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent font-semibold">
              Antlinc
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
