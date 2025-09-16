"use client";

import { motion } from "framer-motion";

const profileLinks = [
  { href: "https://github.com/YashPandey1405", label: "GitHub" },
  { href: "https://www.linkedin.com/in/yashpandey29/", label: "LinkedIn" },
  { href: "https://leetcode.com/u/pandeyyash041/", label: "LeetCode" },
  {
    href: "https://drive.google.com/drive/folders/1g9SM-mmxfu1C5_BDI5AUbNjQiQOWuVCT?usp=sharing",
    label: "resume",
  },
];

export default function LandingPage() {
  const skills = [
    "Full-stack MERN developer and data scientist with expertise in JavaScript, TypeScript, Python, Java, and modern frameworks like Next.js, React, Node.js, and Express.js.",
    "Experienced in database design and scalable backend systems with JWT authentication, WebSockets, Redis caching, and CI/CD pipelines.",
    "Strong foundation in data science and AI, including machine learning, deep learning, and data visualization (NumPy, Pandas, TensorFlow, PyTorch).",
    "Recent focus on Generative AI integration for web applications, exploring OpenAI SDKs, LangGraph alternatives, and advanced agent architectures.",
    "Passionate about building real-time collaborative systems, deploying projects on AWS/Docker, and continuously learning to deliver efficient, innovative solutions.",
  ];

  const projectImages = [
    { src: "/workflow.png", title: "Workflow Diagram" },
    { src: "/Output-1.png", title: "Output 1: User Query & Response" },
    { src: "/Output-2.png", title: "Output 2: Function Calling Trace" },
    { src: "/Output-3.png", title: "Output 3: Agentic Handoff" },
    { src: "/Postman-Response.png", title: "Postman API Response" },
  ];

  return (
    <div className="min-h-screen bg-gray-950 text-white flex flex-col font-sans antialiased">
      {/* Header (Same as SafeBank Assistant) */}
      <header className="sticky top-0 z-10 bg-gray-950/70 backdrop-blur-md border-b border-gray-800 p-4 flex justify-between items-center shadow-lg">
        <h1 className="text-xl sm:text-2xl font-extrabold bg-gradient-to-r from-teal-400 to-sky-500 bg-clip-text text-transparent flex items-center gap-2">
          <svg
            className="w-6 h-6 text-sky-400"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 16H9v-2h2v2zm-1-4h-1v-4h1v4zm4 4h-2v-2h2v2zm-1-4h-2v-4h2v4zm-3-5V7h2v2h-2zm-3-2v2h2V7H8zm4-2v-2h2v2h-2zM8 5v2h2V5H8zm-3 2v2h2V7H5zm12 5h-2v-2h2v2zm0 4h-2v-2h2v2zm-3-4h-2v-4h2v4z" />
          </svg>
          SafeBank Assistant
        </h1>
        <a
          href="/chat"
          className="px-6 py-2 bg-sky-600 hover:bg-sky-700 rounded-full font-semibold text-sm transition-all shadow-lg"
        >
          Launch Assistant
        </a>
      </header>

      <main className="flex-1 overflow-y-auto p-6 space-y-16 lg:space-y-24 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
        {/* Intro Section */}
        <section className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="flex-shrink-0 w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden border-4 border-gray-700/50 shadow-2xl">
            <img
              src="https://res.cloudinary.com/dah7l8utl/image/upload/v1750844086/TaskNexus_MERN-Project/oo5qxmxyw0c4aspjakzs.jpg"
              alt="Yash Pandey's Profile"
              className="object-cover w-full h-full"
            />
          </div>
          <div className="text-center md:text-left">
            <h2 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-teal-400 to-sky-500 bg-clip-text text-transparent mb-4">
              Meet the Developer
            </h2>
            <ul className="space-y-3 text-sm md:text-base text-gray-300">
              {skills.map((skill, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="flex-shrink-0 text-sky-400 mt-1">
                    <svg
                      className="w-4 h-4"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M9 16.2L4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
                    </svg>
                  </span>
                  <span>{skill}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex justify-center md:justify-start gap-4 flex-wrap">
              {profileLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-2 bg-gray-800 border border-gray-700 rounded-full text-gray-200 hover:bg-gray-700 transition-colors shadow-md text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* --- */}
        <hr className="border-gray-800" />

        {/* Project Section */}
        <section className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6 bg-gradient-to-r from-teal-400 to-sky-500 bg-clip-text text-transparent">
            About This Mini-Project
          </h2>
          <div className="max-w-4xl mx-auto text-center text-gray-300 space-y-4 text-lg leading-relaxed">
            <p>
              I made this project after learning from the ChaiCode platform from
              Hitesh Chaudhary sir and Piyush Garg sir.
            </p>
            <p>This project is based on my learning of the OpenAI Agent SDK.</p>
            <p>
              I learned and implemented OpenAISDK, I/P & O/P GuardRails, Agents,
              Handoffs, Traces, and Threads. These concepts helped me a lot to
              learn and implement this basic project.
            </p>
          </div>

          <div className="mt-12 flex flex-col items-center gap-12">
            {projectImages.map((img, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6 }}
                className="w-full max-w-4xl rounded-2xl overflow-hidden border border-gray-800 shadow-2xl bg-gray-900/40 p-6"
              >
                <h3 className="text-xl font-bold mb-4 text-gray-100">
                  {img.title}
                </h3>
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-auto rounded-xl transition-transform duration-300 hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-950/70 border-t border-gray-800 p-4 text-center text-gray-500 text-sm">
        Made with <span className="text-red-500">❤️</span> By Yash Pandey
      </footer>
    </div>
  );
}
