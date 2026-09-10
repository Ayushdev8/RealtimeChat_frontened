"use client";
import Link from "next/link";
import {
  Hash,
  MessageSquare,
  Users,
  Zap,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "@/context/authContext";
 
const FEATURES = [
  {
    icon: Hash,
    title: "Channels that stay organized",
    desc: "Group conversations by team, project, or topic so nothing important gets buried in a single feed.",
  },
  {
    icon: MessageSquare,
    title: "Direct messages, instantly",
    desc: "Reach anyone one-on-one with real-time messaging that feels as fast as texting.",
  },
  {
    icon: Users,
    title: "Every workspace, one place",
    desc: "Switch between all the teams and workspaces you're part of without losing your flow.",
  },
  {
    icon: ShieldCheck,
    title: "Built with security in mind",
    desc: "Email verification and modern auth keep your workspace access safe from day one.",
  },
];
 
export default function Home() {
  const { isAuthenticated,user } = useAuth();
  return (
    <div className=" w-full bg-[#12141A] text-[#ECEAE4] font-sans">
      {/* ---------------- Top nav ---------------- */}
      <header className="flex items-center justify-between px-6 sm:px-10 h-16 border-b border-[#262B35]">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] font-bold font-mono flex items-center justify-center text-sm">
            R
          </span>
          <span className="text-lg font-bold tracking-tight">RealChat</span>
        </div>
 
        <nav className="hidden md:flex items-center gap-8 text-sm text-[#8991A0]">
          <a href="#features" className="hover:text-[#ECEAE4] transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-[#ECEAE4] transition-colors">How it works</a>
        </nav>
                  
            {isAuthenticated === null ? (
                    // Authentication is still being checked
                    <div className="flex items-center">
                      <div className="h-5 w-5 rounded-full border-2 border-gray-700 border-t-[#D89B4A] animate-spin" />
                    </div>
                  ) : isAuthenticated ? (
                    // Logged in
                    <div className="flex items-center">
                      <Link
                        href="/dashboard"
                        className="
                          text-sm font-semibold
                          rounded-lg
                          bg-[#D89B4A]
                          hover:bg-[#E5AA5C]
                          active:scale-[0.97]
                          text-[#12141A]
                          px-4 py-2
                          transition-all duration-150
                        "
                      >
                        Dashboard
                      </Link>
                    </div>
                  ) : (
                    // Not logged in
                    <div className="flex items-center gap-3">
                      <Link
                        href="/login"
                        className="
                          text-sm font-medium
                          text-[#8991A0]
                          hover:text-[#ECEAE4]
                          active:scale-[0.97]
                          transition-all duration-150
                          px-2
                        "
                      >
                        Log in
                      </Link>

                      <Link
                        href="/signup"
                        className="
                          text-sm font-semibold
                          rounded-lg
                          bg-[#D89B4A]
                          hover:bg-[#E5AA5C]
                          active:scale-[0.97]
                          text-[#12141A]
                          px-4 py-2
                          transition-all duration-150
                        "
                      >
                        Get started
                      </Link>
                    </div>
                )}
      </header>
 
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden px-6 sm:px-10 pt-20 pb-24 sm:pt-28 sm:pb-32">
        
        
 
        <div className="max-w-3xl mx-auto text-center relative z-10">
          {isAuthenticated && 
            <div className="mb-5 flex items-center gap-4 rounded-xl border border-[#262B35] bg-[#181B22] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D89B4A] text-lg font-bold text-[#181B22]">
                    {user.username?.charAt(0).toUpperCase()}
                </div>

                <div>
                    <p className="text-sm text-[#8991A0]">Welcome back</p>

                    <h2 className="text-xl font-semibold text-[#ECEAE4]">
                        {user.username}
                    </h2>
                </div>
          </div>}
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#262B35] bg-[#181B22] text-[#D89B4A] text-xs font-semibold px-3 py-1.5 mb-6">
            <Zap size={13} />
            Now with instant OTP-secured sign up
          </span>
 
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            Where teams actually get things done, together.
          </h1>
 
          <p className="text-[#8991A0] text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
            Channels, direct messages, and every workspace you belong to —
            organized in one calm, fast place built for teams that move quickly.
          </p>
 
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/signup"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] text-[#12141A] font-semibold text-sm px-6 py-3 transition-colors"
            >
              Get started free
              <ArrowRight size={16} />
            </Link>
            <a
              href="#features"
              className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-lg border border-[#262B35] bg-[#181B22] hover:bg-[#20242C] hover:border-[#3A4048] text-sm font-medium px-6 py-3 transition-colors"
            >
              See how it works
            </a>
          </div>
        </div>
      </section>
 
      {/* ---------------- Feature grid ---------------- */}
      <section id="features" className="px-6 sm:px-10 pb-24">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
              Everything your team needs, nothing it doesn't
            </h2>
            <p className="text-[#8991A0] text-sm sm:text-base max-w-lg mx-auto">
              Built to feel light on day one and scale quietly as your team grows.
            </p>
          </div>
 
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FEATURES.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-xl border border-[#262B35] bg-[#181B22] p-5 hover:border-[#3A4048] transition-colors"
              >
                <span className="w-10 h-10 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] flex items-center justify-center mb-4">
                  <Icon size={18} />
                </span>
                <h3 className="text-sm font-semibold mb-2">{title}</h3>
                <p className="text-[#8991A0] text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
 
      {/* ---------------- CTA band ---------------- */}
      <section id="how-it-works" className="px-6 sm:px-10 pb-20">
        <div className="max-w-4xl mx-auto rounded-2xl border border-[#262B35] bg-[#181B22] px-8 py-12 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
            Ready to bring your team together?
          </h2>
          <p className="text-[#8991A0] text-sm sm:text-base mb-8 max-w-md mx-auto">
            Create your account in under a minute — verify your email with a
            one-time code and you're straight into your workspace.
          </p>
          <Link
            href="/signup"
            className="inline-flex items-center gap-2 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] text-[#12141A] font-semibold text-sm px-6 py-3 transition-colors"
          >
            Create your workspace
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
 
      {/* ---------------- Footer ---------------- */}
      <footer className="border-t border-[#1E222A] px-6 sm:px-10 py-8">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#5C6470]">
          <span>&copy; {new Date().getFullYear()} Workspace, Inc. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-[#8991A0] transition-colors">Privacy</a>
            <a href="#" className="hover:text-[#8991A0] transition-colors">Terms</a>
            <a href="#" className="hover:text-[#8991A0] transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
 