"use client";

import { FaInstagram, FaLinkedin, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-slate-800 to-slate-900 mt-0">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="AI Trip Planner"
              className="w-12 h-12 object-contain"
            />

            <div>
              <h3 className="font-bold text-xl text-white">
                AI Trip Planner
              </h3>

              <p className="text-sm text-slate-400">
                Plan smarter. Travel better.
              </p>

              <p className="text-xs text-slate-500 mt-1">
                Built by Prathviraj Gowda
              </p>
            </div>
          </div>

          <div className="flex items-center gap-8">

            <a
              href="https://instagram.com/prathvi_ever_smiling_boy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-pink-400 transition-colors duration-200"
            >
              <FaInstagram size={26} />
            </a>

            <a
              href="https://linkedin.com/in/prathviraj-gowda"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-blue-400 transition-colors duration-200"
            >
              <FaLinkedin size={26} />
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=prathvirajgowda3195@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-red-400 transition-colors duration-200"
            >
              <FaEnvelope size={26} />
            </a>

          </div>

        </div>

        <div className="border-t border-slate-700 mt-8 pt-6 text-center text-sm text-slate-500">
          © 2026 AI Trip Planner. All rights reserved.
        </div>
      </div>
    </footer>
  );
}