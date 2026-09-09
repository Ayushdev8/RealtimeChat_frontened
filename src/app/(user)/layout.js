import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavbarCom from "./navbar";
import { AuthProvider } from "@/context/authContext";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer } from "react-toastify";
import { WorkspaceProvider } from "@/context/workspaceContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "RealChat",
  description: "Realtime chat application",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#12141A]">
        <AuthProvider>
          <WorkspaceProvider>
        
        {children}

          <ToastContainer
          position="top-right"
          autoClose={3000}
          pauseOnHover
          closeOnClick
          theme="dark"
        />
        </WorkspaceProvider>
        </AuthProvider>
        </body>
    </html>
  );
}
