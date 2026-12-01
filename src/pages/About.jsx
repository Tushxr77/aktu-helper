
import { useState } from "react";
import { Link } from "react-router-dom";
import founderImage from "../assets/tushar.jpg";

import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaExternalLinkAlt,
  FaBookOpen,
  FaFileAlt,
  FaCloudUploadAlt,
  FaGraduationCap,
  FaCode,
  FaShareAlt,
  FaCheck,
} from "react-icons/fa";

function About() {
  const [copied, setCopied] = useState(false);

  const websiteUrl = "https://aktu-helper.vercel.app/";

  const handleShare = async () => {
    const shareData = {
      title: "AKTU Helper",
      text: "Explore AKTU Helper — a student-focused platform for academic resources and exam preparation.",
      url: websiteUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(websiteUrl);
        setCopied(true);

        setTimeout(() => {
          setCopied(false);
        }, 2500);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(websiteUrl);
          setCopied(true);

          setTimeout(() => {
            setCopied(false);
          }, 2500);
        } catch {
          alert("Please copy the website link manually: " + websiteUrl);
        }
      }
    }
  };

  const features = [
    {
      icon: <FaBookOpen />,
      title: "Previous Year Papers",
      description:
        "Explore previous year question papers organized to help students prepare for university examinations.",
      color: "text-blue-600 dark:text-blue-400",
      bg: "bg-blue-50 dark:bg-blue-950/40",
    },
    {
      icon: <FaFileAlt />,
      title: "Study Materials",
      description:
        "Find academic notes and learning resources in a structured and student-friendly environment.",
      color: "text-indigo-600 dark:text-indigo-400",
      bg: "bg-indigo-50 dark:bg-indigo-950/40",
    },
    {
      icon: <FaCloudUploadAlt />,
      title: "Resource Sharing",
      description:
        "Make academic resource sharing easier and help students contribute useful materials.",
      color: "text-cyan-600 dark:text-cyan-400",
      bg: "bg-cyan-50 dark:bg-cyan-950/40",
    },
  ];

  const technologies = [
    "React",
    "Vite",
    "Tailwind CSS",
    "React Router",
    "Firebase",
    "JavaScript",
  ];

  return (
    <main className="min-h-screen bg-slate-50 dark:bg-[#080D19] text-slate-900 dark:text-slate-100 transition-colors duration-300">

      {/* HERO SECTION */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-slate-50 to-indigo-100 dark:from-[#0B1425] dark:via-[#080D19] dark:to-[#111B32]" />

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/10 dark:bg-indigo-500/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24">

          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">

            {/* LEFT SIDE - PROJECT INTRODUCTION */}
            <div>

              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-200 dark:border-indigo-400/30 bg-white/70 dark:bg-indigo-500/10 text-blue-700 dark:text-indigo-300 text-sm font-semibold mb-7">
                <FaGraduationCap />
                A Platform Built for Students
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
                Your academic<br></br>
                <span className="text-cyan-600 dark:text-cyan-300 font-bold">
                  journey,
                </span>
                <span className="block">
                  made simpler.
                </span>
              </h1>

              <p className="max-w-xl mt-7 text-lg leading-8 text-slate-600 dark:text-slate-300">
                Searching for academic resources should not
                be harder than studying itself.
                AKTU Helper brings useful academic resources
                together in one organized platform to help
                students prepare, learn, and move forward
                with confidence.
              </p>

              <div className="flex flex-wrap gap-4 mt-9">

                <Link
                  to="/papers"
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl bg-indigo-600 text-white font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 hover:-translate-y-0.5 transition"
                >
                  Explore Resources
                  <FaArrowRight />
                </Link>

                <button
                  onClick={handleShare}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#111B2E] text-slate-800 dark:text-slate-100 font-semibold hover:border-indigo-400 transition"
                >
                  {copied ? <FaCheck /> : <FaShareAlt />}
                  {copied ? "Link Copied!" : "Share Website"}
                </button>

              </div>

              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 text-sm text-slate-500 dark:text-slate-400">
                <span className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500" />
                  Student-focused
                </span>

                <span className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500" />
                  Organized resources
                </span>

                <span className="flex items-center gap-2">
                  <FaCheck className="text-emerald-500" />
                  Easy to explore
                </span>
              </div>

            </div>

            {/* RIGHT SIDE - DEVELOPER PROFILE */}
            <div className="relative max-w-md mx-auto w-full">

              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-blue-500/20 via-indigo-500/10 to-cyan-500/20 blur-2xl" />

              <div className="relative rounded-3xl border border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-[#111B2E]/95 p-5 md:p-7 shadow-2xl shadow-slate-300/30 dark:shadow-black/30">

                <div className="flex items-center justify-between mb-5">
                  <span className="text-xs font-bold tracking-widest uppercase text-slate-500 dark:text-slate-400">
                    Meet the Developer
                  </span>

                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_12px_#10b981]" />
                </div>

                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={founderImage}
                    alt="Tushar Sharma - Developer of AKTU Helper"
                    className="w-full h-72 sm:h-80 object-cover object-center"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-white/70 text-sm font-medium">
                      B.Tech · Computer Science
                    </p>

                    <h2 className="text-3xl font-black text-white mt-1">
                      Tushar Sharma
                    </h2>

                    <p className="text-slate-200 text-sm mt-2 leading-6">
                      Developer · Learner · Problem Solver
                    </p>
                  </div>
                </div>

                <p className="text-slate-600 dark:text-slate-300 leading-7 mt-6">
                  I am a Computer Science student passionate
                  about software development and building
                  practical digital products that solve
                  real-world problems.
                </p>

                <div className="flex gap-3 mt-6">

                  <a
                    href="https://github.com/Tushxr77"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="flex-1 inline-flex justify-center items-center gap-2 py-3 rounded-xl bg-slate-900 dark:bg-slate-700 text-white font-semibold hover:bg-slate-800 transition"
                  >
                    <FaGithub size={18} />
                    GitHub
                    <FaExternalLinkAlt size={11} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/tushar-sharma-022673302/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="flex-1 inline-flex justify-center items-center gap-2 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                  >
                    <FaLinkedin size={18} />
                    LinkedIn
                    <FaExternalLinkAlt size={11} />
                  </a>

                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* STUDENT VALUE SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">

        <div className="max-w-3xl mb-12">

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-4">
            Why AKTU Helper?
          </p>

          <h2 className="text-3xl md:text-5xl font-black leading-tight">
            Less searching.
            <span className="block text-slate-500 dark:text-slate-400">
              More learning.
            </span>
          </h2>

          <p className="mt-5 text-lg leading-8 text-slate-600 dark:text-slate-300">
            Every student deserves a simpler way to find
            academic resources. AKTU Helper is designed
            to make that process more organized and
            convenient.
          </p>

        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111B2E] p-7 hover:-translate-y-1 hover:border-indigo-300 dark:hover:border-indigo-400/50 hover:shadow-xl hover:shadow-indigo-500/5 transition duration-300"
            >

              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl ${feature.bg} ${feature.color}`}
              >
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mt-6 mb-3">
                {feature.title}
              </h3>

              <p className="text-slate-600 dark:text-slate-400 leading-7">
                {feature.description}
              </p>

              <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                Explore platform
                <FaArrowRight className="group-hover:translate-x-1 transition" />
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* PROJECT PURPOSE */}
      <section className="bg-white dark:bg-[#0D1627] border-y border-slate-200 dark:border-slate-800">

        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">

          <div className="grid lg:grid-cols-2 gap-12 items-center">

            <div>

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-4">
                The Purpose
              </p>

              <h2 className="text-3xl md:text-4xl font-black leading-tight">
                Created with students in mind.
              </h2>

              <p className="mt-6 text-slate-600 dark:text-slate-300 leading-8">
                Academic resources are often spread across
                different websites, groups, and platforms.
                Finding the right material can take time
                and interrupt a student's preparation.
              </p>

              <p className="mt-4 text-slate-600 dark:text-slate-300 leading-8">
                AKTU Helper aims to bring these resources
                into a structured experience where students
                can navigate by course, branch, semester,
                and subject.
              </p>

            </div>

            <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#111B32] to-indigo-950 p-8 md:p-10 text-white shadow-2xl">

              <div className="w-14 h-14 rounded-2xl bg-indigo-500/20 flex items-center justify-center text-indigo-300 text-2xl mb-7">
                <FaGraduationCap />
              </div>

              <h3 className="text-2xl md:text-3xl font-bold leading-tight">
                A better academic resource experience.
              </h3>

              <p className="mt-5 text-slate-300 leading-8">
                The goal is simple: help students spend
                less time looking for resources and more
                time using them to learn and prepare.
              </p>

              <Link
                to="/papers"
                className="inline-flex items-center gap-3 mt-8 px-5 py-3 rounded-xl bg-white text-slate-900 font-bold hover:bg-indigo-100 transition"
              >
                Start Exploring
                <FaArrowRight />
              </Link>

            </div>

          </div>
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section className="max-w-7xl mx-auto px-6 py-16 md:py-20">

        <div className="grid lg:grid-cols-2 gap-12 items-center">

          <div>

            <p className="text-sm font-bold uppercase tracking-[0.2em] text-indigo-600 dark:text-indigo-400 mb-4">
              Built with Technology
            </p>

            <h2 className="text-3xl md:text-4xl font-black">
              Learning by building.
            </h2>

            <p className="mt-6 text-slate-600 dark:text-slate-300 leading-8">
              AKTU Helper is a practical development
              project through which I am applying
              frontend development, responsive design,
              routing, and cloud resource integration
              to create a useful student platform.
            </p>

          </div>

          <div className="rounded-3xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#111B2E] p-8 shadow-lg">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 rounded-xl bg-indigo-100 dark:bg-indigo-500/15 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                <FaCode size={20} />
              </div>

              <h3 className="text-xl font-bold">
                Technology Stack
              </h3>
            </div>

            <div className="flex flex-wrap gap-3">
              {technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#1B2942] text-slate-700 dark:text-slate-200 text-sm font-semibold"
                >
                  {tech}
                </span>
              ))}
            </div>

            <a
              href="https://github.com/Tushxr77/aktu-helper"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-8 text-indigo-600 dark:text-indigo-400 font-semibold hover:gap-3 transition-all"
            >
              View source code
              <FaArrowRight />
            </a>

          </div>

        </div>
      </section>

      {/* FINAL SHARE SECTION */}
      <section className="max-w-7xl mx-auto px-6 pb-16 md:pb-24">

        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-blue-700 to-slate-900 p-8 md:p-14 text-white shadow-2xl">

          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-cyan-400/20 blur-3xl" />

          <div className="relative grid lg:grid-cols-[1fr_auto] gap-8 items-center">

            <div>

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-200 mb-4">
                Spread the Word
              </p>

              <h2 className="text-3xl md:text-5xl font-black leading-tight">
                Help another student discover AKTU Helper.
              </h2>

              <p className="mt-5 max-w-2xl text-blue-100 leading-8">
                Know someone preparing for AKTU exams?
                Share this platform with them and help
                make academic resources easier to find.
              </p>

            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">

              <button
                onClick={handleShare}
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl bg-white text-indigo-700 font-bold hover:bg-blue-50 transition whitespace-nowrap"
              >
                {copied ? <FaCheck /> : <FaShareAlt />}
                {copied ? "Link Copied!" : "Share AKTU Helper"}
              </button>

              <a
                href={websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-6 py-4 rounded-xl border border-white/30 bg-white/10 text-white font-semibold hover:bg-white/20 transition whitespace-nowrap"
              >
                Visit Website
                <FaExternalLinkAlt size={13} />
              </a>

            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
