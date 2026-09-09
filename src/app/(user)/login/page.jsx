"use client";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import api from "@/service/api";
import { useAuth } from "@/context/authContext";
import ErrorAlert from "@/error/error";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

const GoogleMark = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      fill="#EA4335"
      d="M12 10.2v3.9h5.5c-.24 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.2s2.7-6.2 6-6.2c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.9 2.9 14.7 2 12 2 6.9 2 2.7 6.1 2.7 11.2S6.9 20.4 12 20.4c6.9 0 9.6-4.8 9.6-7.3 0-.5-.05-.9-.13-1.3H12Z"
    />
  </svg>
);

export default function LoginPage(){
  const { setUser ,setIsAuthenticated } = useAuth();
  const router = useRouter();
    const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    setSubmitting(true);
     try{
       const res = await api.post("/auth/user/login",{
            "email":email,
            "password":password,
       })
        
        
        console.log(res.data);
        
        
        localStorage.setItem("access",res.data.accessToken);
        localStorage.setItem("refresh",res.data.refreshToken);
        setUser(res.data.user);
        setIsAuthenticated(true);
        
        router.push("/dashboard");
        toast.success("Logged in succesfully")
        
     }catch (err) {
        console.log("Login error:", err);

        const message =
          err.response?.data?.message ||
          err.response?.data?.error ||
          "Login failed. Please check your credentials.";

        setError(message);
      }finally{
      setSubmitting(false);
      
     }
  };
        

  return (
    <div className="min-h-screen w-full flex bg-[#12141A] text-[#ECEAE4] font-sans">
      {/* Left branding panel — hidden below lg */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 bg-[#181B22] border-r border-[#262B35] overflow-hidden">

        <div className="flex items-center gap-2 relative z-10">
          <span className="w-8 h-8 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] font-bold font-mono flex items-center justify-center text-sm">
            W
          </span>
          <span className="text-lg font-bold tracking-tight">Workspace</span>
        </div>

        <div className="relative z-10 max-w-md">
          <h1 className="text-3xl font-bold tracking-tight leading-snug mb-3">
            Pick up right where your team left off.
          </h1>
          <p className="text-[#8991A0] text-sm leading-relaxed">
            Channels, direct messages, and every workspace you're part of —
            all synced and waiting for you on the other side of this login.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#5C6470]">
          &copy; {new Date().getFullYear()} Workspace, Inc. All rights reserved.
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10">
          <ErrorAlert message={error} onClose ={()=>setError("")}/>
        <div className="w-full max-w-sm">
          {/* Mobile-only brand mark */}
          <div className="flex lg:hidden items-center gap-2 mb-10 justify-center">
            <span className="w-8 h-8 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] font-bold font-mono flex items-center justify-center text-sm">
              W
            </span>
            <span className="text-lg font-bold tracking-tight">Workspace</span>
          </div>

          <h2 className="text-2xl font-bold tracking-tight mb-1">Welcome back</h2>
          <p className="text-[#8991A0] text-sm mb-8">Log in to continue to your workspaces.</p>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {/* Email */}
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                Email
              </label>
              <div
                className="flex items-center gap-2 rounded-lg border bg-[#181B22] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors "
              >
                <Mail size={16} className="text-[#5C6470] shrink-0" />
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full bg-transparent text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none"
                />
              </div>
            
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0]">
                  Password
                </label>
                <a href="#" className="text-xs font-medium text-[#D89B4A] hover:text-[#E5AA5C] transition-colors">
                  Forgot password?
                </a>
              </div>
              <div
                className="flex items-center gap-2 rounded-lg border bg-[#181B22] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors "
                 
              >
                <Lock size={16} className="text-[#5C6470] shrink-0" />
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  className="w-full bg-transparent text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="text-[#5C6470] hover:text-[#ECEAE4] transition-colors shrink-0"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 rounded accent-[#D89B4A] bg-[#181B22] border-[#262B35]"
              />
              <span className="text-sm text-[#8991A0]">Remember me for 30 days</span>
            </label>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] disabled:opacity-60 disabled:cursor-not-allowed text-[#12141A] font-semibold text-sm py-2.5 transition-colors"
            >
              {submitting ? "Logging in..." : "Log in"}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <span className="h-px flex-1 bg-[#262B35]" />
            <span className="text-xs text-[#5C6470] uppercase tracking-wide">or continue with</span>
            <span className="h-px flex-1 bg-[#262B35]" />
          </div>

          {/* OAuth */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 rounded-lg border border-[#262B35] bg-[#181B22] hover:bg-[#20242C] hover:border-[#3A4048] transition-colors py-2.5 text-sm font-medium">
              <GoogleMark size={16} />
              Google
            </button>
            <button className="flex items-center justify-center gap-2 rounded-lg border border-[#262B35] bg-[#181B22] hover:bg-[#20242C] hover:border-[#3A4048] transition-colors py-2.5 text-sm font-medium">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
              </svg>
              GitHub
            </button>
          </div>

          <p className="text-center text-sm text-[#8991A0] mt-8">
            Don't have an account?{" "}
            <Link href="/signup" className="text-[#D89B4A] font-medium hover:text-[#E5AA5C] transition-colors">
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
    
}
