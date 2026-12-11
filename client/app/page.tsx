import Link from "next/link";
import { Metadata, Viewport } from "next";
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Users } from "lucide-react";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#D82C2C",
};

export const metadata: Metadata = {
  title: "ResidentIQ | Hostel Seat Allocation - IIIT Una",
  description: "Online hostel seat allotment portal for IIIT Una.",
};

const STEPS = [
  {
    step: "01",
    title: "Sign in with your institute ID",
    desc: "Students log in using their roll number; wardens access the administration portal.",
  },
  {
    step: "02",
    title: "Choose your room & berth",
    desc: "Browse live floor layouts, filter available rooms, and lock your preferred seat.",
  },
  {
    step: "03",
    title: "Confirm your allotment",
    desc: "Coordinate roommate invites or finalize your seat allocation in real time.",
  },
];

const FEATURES = [
  {
    icon: Layers,
    title: "Live Room Availability",
    desc: "Up-to-date floor and room status synced directly with the hostel database.",
  },
  {
    icon: Users,
    title: "Roommate Coordination",
    desc: "Send and accept roommate invites before locking shared rooms.",
  },
  {
    icon: ShieldCheck,
    title: "Direct Warden Oversight",
    desc: "Transparent allotment windows, rules, and instant confirmation.",
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#1A1A1A] font-sans antialiased selection:bg-[#D82C2C] selection:text-white flex flex-col justify-between relative">
      <div className="absolute inset-0 swiss-grid-pattern opacity-35 pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col">
        {/* Header */}
        <header className="w-full border-b border-[#1A1A1A]/10 bg-white/95 backdrop-blur-md sticky top-0 z-50">
          <div className="w-full px-4 sm:px-6 py-3.5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3 group cursor-pointer">
              <div className="w-9 h-9 bg-[#1A1A1A] flex items-center justify-center text-white font-bold text-lg relative transition-colors duration-200 group-hover:bg-[#D82C2C]">
                <span className="font-mono text-sm tracking-tighter">RQ</span>
                <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-[#D82C2C] group-hover:bg-[#1A1A1A] transition-colors" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-xl font-bold tracking-tight text-[#1A1A1A] leading-none">ResidentIQ</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#71717A] mt-0.5">
                  IIIT Una • Hostel Portal
                </span>
              </div>
            </Link>

            <div className="flex items-center gap-2.5 sm:gap-3">
              <Link
                href="/login"
                className="px-4 py-2 text-xs font-semibold text-[#1A1A1A] border border-[#1A1A1A] rounded hover:bg-[#F2F2F2] transition-all cursor-pointer inline-flex items-center"
              >
                Warden Portal
              </Link>
              <Link
                href="/login"
                className="px-4 sm:px-5 py-2 text-xs font-semibold text-white bg-[#D82C2C] hover:bg-[#C02222] border border-[#D82C2C] rounded shadow-sm transition-all cursor-pointer inline-flex items-center gap-1.5"
              >
                Student Login <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="w-full px-4 sm:px-6 py-12 lg:py-16 flex-1 flex flex-col justify-center gap-14">
          {/* Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#F2F2F2] border border-[#1A1A1A]/10 rounded text-xs font-mono font-semibold text-[#1A1A1A]">
                <span className="w-2 h-2 bg-[#D82C2C] inline-block" />
                <span>IIIT Una Hostel Allotment</span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-[#1A1A1A] leading-[1.08]">
                Book your hostel room online.
              </h1>

              <p className="text-base sm:text-lg text-[#71717A] leading-relaxed max-w-2xl">
                View real-time room availability, coordinate with roommates, and lock your hostel berth without paperwork.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/login"
                  className="px-6 py-3 bg-[#D82C2C] text-white font-semibold text-sm rounded hover:bg-[#C02222] transition-all cursor-pointer inline-flex items-center gap-2 shadow-sm"
                >
                  Student Login <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/login"
                  className="px-6 py-3 bg-white text-[#1A1A1A] border border-[#1A1A1A] font-semibold text-sm rounded hover:bg-[#F2F2F2] transition-all cursor-pointer inline-flex items-center"
                >
                  Warden Portal
                </Link>
              </div>
            </div>

            {/* Clean Process Card */}
            <div className="lg:col-span-5">
              <div className="bg-white border border-[#1A1A1A]/15 rounded-lg p-6 shadow-sm space-y-5">
                <div className="flex items-center justify-between pb-3 border-b border-[#1A1A1A]/10">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#1A1A1A]">
                    How Allotment Works
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#D82C2C]" />
                </div>

                <div className="space-y-4">
                  {STEPS.map((item) => (
                    <div
                      key={item.step}
                      className="flex gap-4 items-start p-3.5 rounded border border-[#1A1A1A]/10 bg-[#FAFAFA]"
                    >
                      <span className="font-mono text-xs font-bold text-white bg-[#1A1A1A] px-2 py-1 rounded shrink-0">
                        {item.step}
                      </span>
                      <div className="text-left">
                        <p className="text-sm font-bold text-[#1A1A1A]">{item.title}</p>
                        <p className="text-xs text-[#71717A] mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Minimal 3-Card Feature Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-8 border-t border-[#1A1A1A]/10">
            {FEATURES.map((feat) => {
              const Icon = feat.icon;
              return (
                <div
                  key={feat.title}
                  className="bg-white border border-[#1A1A1A]/15 rounded-lg p-5 text-left hover:border-[#1A1A1A]/40 transition-colors"
                >
                  <div className="w-9 h-9 rounded bg-[#F2F2F2] border border-[#1A1A1A]/10 flex items-center justify-center mb-3 text-[#D82C2C]">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h2 className="text-sm font-bold text-[#1A1A1A]">{feat.title}</h2>
                  <p className="text-xs text-[#71717A] mt-1 leading-relaxed">{feat.desc}</p>
                </div>
              );
            })}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="relative z-10 w-full border-t border-[#1A1A1A]/10 bg-white py-4 px-4 sm:px-6 text-xs font-mono text-[#71717A]">
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-2">
          <p>© 2026 IIIT Una • ResidentIQ</p>
          <p>Hostel Seat Allocation Portal</p>
        </div>
      </footer>
    </div>
  );
}
