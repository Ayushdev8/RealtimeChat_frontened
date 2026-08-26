"use client";
import { useState, useRef, useEffect } from "react";
import { Mail, Lock, User, Eye, EyeOff, ArrowLeft, ShieldCheck } from "lucide-react";
import api from "@/service/api";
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

// const OTP_LENGTH = 6;
// const RESEND_SECONDS = 30;

export default function SignUpPage() {
  const [step, setStep] = useState("form"); // "form" | "otp"
  const router = useRouter();

  // ---- form state ----
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  
  const [submitting, setSubmitting] = useState(false);

  // // ---- otp state ----
  // const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(""));
  // const [otpError, setOtpError] = useState("");
  // const [verifying, setVerifying] = useState(false);
  // const [verified, setVerified] = useState(false);
  // const [resendTimer, setResendTimer] = useState(RESEND_SECONDS);
  // const inputsRef = useRef([]);

  // useEffect(() => {
  //   if (step !== "otp" || resendTimer <= 0) return;
  //   const t = setInterval(() => setResendTimer((s) => s - 1), 1000);
  //   return () => clearInterval(t);
  // }, [step, resendTimer]);

  const validate = () => {
    const next = {};
    if (!username.trim()) next.username = "Username is required";
    else if (username.trim().length < 3) next.username = "At least 3 characters";
    if (!email.trim()) next.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(email)) next.email = "Enter a valid email";
    if (!password) next.password = "Password is required";
    else if (password.length < 6) next.password = "At least 6 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) return;
    setSubmitting(true)
     
     try{
        const res = await api.post("/auth/signup",{
              "username":username,
              "email":email,
              "password":password
        })
        
        setSubmitting(false)
        
        router.push("/login")
        toast.success("You are succefully registered")
        
       console.log(res.data)
     }catch(err){
      console.log(err.response.data)
      // setErrors(err.response.data)
      setSubmitting(false)
     }finally{
      setSubmitting(false)
     }
    
     
  };

  // const handleOtpChange = (index, value) => {
  //   const digit = value.replace(/\D/g, "").slice(-1);
  //   const next = [...otp];
  //   next[index] = digit;
  //   setOtp(next);
  //   setOtpError("");
  //   if (digit && index < OTP_LENGTH - 1) inputsRef.current[index + 1]?.focus();
  // };

  // const handleOtpKeyDown = (index, e) => {
  //   if (e.key === "Backspace" && !otp[index] && index > 0) {
  //     inputsRef.current[index - 1]?.focus();
  //   }
  // };

  // const handleOtpPaste = (e) => {
  //   const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
  //   if (!text) return;
  //   e.preventDefault();
  //   const next = Array(OTP_LENGTH).fill("");
  //   text.split("").forEach((ch, i) => (next[i] = ch));
  //   setOtp(next);
  //   inputsRef.current[Math.min(text.length, OTP_LENGTH - 1)]?.focus();
  // };

  // const handleVerify = (e) => {
  //   e.preventDefault();
  //   const code = otp.join("");
  //   if (code.length < OTP_LENGTH) {
  //     setOtpError("Enter all 6 digits");
  //     return;
  //   }
  //   setVerifying(true);
  //   // Simulate verification — replace with a real API call
  //   setTimeout(() => {
  //     setVerifying(false);
  //     setVerified(true); // demo: any complete 6-digit code "succeeds"
  //   }, 900);
  // };

  // const handleResend = () => {
  //   if (resendTimer > 0) return;
  //   setOtp(Array(OTP_LENGTH).fill(""));
  //   setOtpError("");
  //   setResendTimer(RESEND_SECONDS);
  //   inputsRef.current[0]?.focus();
  //   // Trigger a real resend API call here
  // };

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
            Bring your team into one place.
          </h1>
          <p className="text-[#8991A0] text-sm leading-relaxed">
            Create your account in a minute — channels, direct messages, and
            every workspace you join will be waiting right where you left them.
          </p>
        </div>

        <p className="relative z-10 text-xs text-[#5C6470]">
          &copy; {new Date().getFullYear()} Workspace, Inc. All rights reserved.
        </p>
      </div>

      {/* Right panel */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="w-full max-w-sm">
          {/* Mobile-only brand mark */}
          <div className="flex lg:hidden items-center gap-2 mb-10 justify-center">
            <span className="w-8 h-8 rounded-lg bg-[#D89B4A]/15 text-[#D89B4A] font-bold font-mono flex items-center justify-center text-sm">
              W
            </span>
            <span className="text-lg font-bold tracking-tight">Workspace</span>
          </div>

          {step === "form" && (
            <>
              <h2 className="text-2xl font-bold tracking-tight mb-1">Create your account</h2>
              <p className="text-[#8991A0] text-sm mb-8">Enter your details to get started.</p>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Username */}
                <div>
                  <label htmlFor="username" className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                    Name
                  </label>
                  <div
                    className={`flex items-center gap-2 rounded-lg border bg-[#181B22] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors ${
                      errors.username ? "border-[#D9695F]" : "border-[#262B35]"
                    }`}
                  >
                    <User size={16} className="text-[#5C6470] shrink-0" />
                    <input
                      id="username"
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="yourname"
                      autoComplete="username"
                      className="w-full bg-transparent text-sm text-[#ECEAE4] placeholder-[#5C6470] outline-none"
                    />
                  </div>
                  {errors.username && <p className="mt-1.5 text-xs text-[#D9695F]">{errors.username}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                    Email
                  </label>
                  <div
                    className={`flex items-center gap-2 rounded-lg border bg-[#181B22] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors ${
                      errors.email ? "border-[#D9695F]" : "border-[#262B35]"
                    }`}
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
                  {errors.email && <p className="mt-1.5 text-xs text-[#D9695F]">{errors.email}</p>}
                </div>

                {/* Password */}
                <div>
                  <label htmlFor="password" className="block text-xs font-semibold uppercase tracking-wide text-[#8991A0] mb-1.5">
                    Password
                  </label>
                  <div
                    className={`flex items-center gap-2 rounded-lg border bg-[#181B22] px-3 py-2.5 focus-within:border-[#D89B4A] transition-colors ${
                      errors.password ? "border-[#D9695F]" : "border-[#262B35]"
                    }`}
                  >
                    <Lock size={16} className="text-[#5C6470] shrink-0" />
                    <input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="new-password"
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
                  {errors.password && <p className="mt-1.5 text-xs text-[#D9695F]">{errors.password}</p>}
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] disabled:opacity-60 disabled:cursor-not-allowed text-[#12141A] font-semibold text-sm py-2.5 transition-colors"
                >
                  {submitting ? "Creating..." : "Create account"}
                </button>
              </form>

              <div className="flex items-center gap-3 my-6">
                <span className="h-px flex-1 bg-[#262B35]" />
                <span className="text-xs text-[#5C6470] uppercase tracking-wide">or continue with</span>
                <span className="h-px flex-1 bg-[#262B35]" />
              </div>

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
                Already have an account?{" "}
                <a href="#" className="text-[#D89B4A] font-medium hover:text-[#E5AA5C] transition-colors">
                  Log in
                </a>
              </p>
            </>
          )}

          {/* {step === "otp" && !verified && (
            <>
              <button
                onClick={() => setStep("form")}
                className="flex items-center gap-1.5 text-sm text-[#8991A0] hover:text-[#ECEAE4] transition-colors mb-6"
              >
                <ArrowLeft size={15} />
                Back
              </button>

              <h2 className="text-2xl font-bold tracking-tight mb-1">Verify your email</h2>
              <p className="text-[#8991A0] text-sm mb-8">
                We sent a 6-digit code to{" "}
                <span className="text-[#ECEAE4] font-medium">{email}</span>. Enter it below to
                confirm your account.
              </p>

              <form onSubmit={handleVerify} noValidate>
                <div className="flex justify-between gap-2 mb-2" onPaste={handleOtpPaste}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputsRef.current[i] = el)}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(i, e)}
                      className={`w-11 h-12 sm:w-12 sm:h-14 text-center text-lg font-semibold rounded-lg border bg-[#181B22] text-[#ECEAE4] outline-none focus:border-[#D89B4A] transition-colors ${
                        otpError ? "border-[#D9695F]" : "border-[#262B35]"
                      }`}
                    />
                  ))}
                </div>
                {otpError && <p className="text-xs text-[#D9695F] mb-4">{otpError}</p>}

                <button
                  type="submit"
                  disabled={verifying}
                  className="w-full mt-4 rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] disabled:opacity-60 disabled:cursor-not-allowed text-[#12141A] font-semibold text-sm py-2.5 transition-colors"
                >
                  {verifying ? "Verifying..." : "Verify code"}
                </button>
              </form>

              <p className="text-center text-sm text-[#8991A0] mt-6">
                Didn't get a code?{" "}
                <button
                  onClick={handleResend}
                  disabled={resendTimer > 0}
                  className={`font-medium transition-colors ${
                    resendTimer > 0
                      ? "text-[#5C6470] cursor-not-allowed"
                      : "text-[#D89B4A] hover:text-[#E5AA5C]"
                  }`}
                >
                  {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend code"}
                </button>
              </p>
            </>
          )} */}

          {/* {step === "otp" && verified && (
            <div className="flex flex-col items-center text-center py-10">
              <span className="w-14 h-14 rounded-full bg-[#5B9279]/15 text-[#5B9279] flex items-center justify-center mb-5">
                <ShieldCheck size={26} />
              </span>
              <h2 className="text-2xl font-bold tracking-tight mb-1">Email verified</h2>
              <p className="text-[#8991A0] text-sm mb-8 max-w-xs">
                Your account for <span className="text-[#ECEAE4] font-medium">{username}</span> is
                ready to go.
              </p>
              <button className="w-full rounded-lg bg-[#D89B4A] hover:bg-[#E5AA5C] text-[#12141A] font-semibold text-sm py-2.5 transition-colors">
                Continue to Workspace
              </button>
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
}