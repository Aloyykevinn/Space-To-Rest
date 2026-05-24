import { Link } from "react-router";
import { BookHeart, SmilePlus, Users, BotMessageSquare, PhoneCall, Rocket } from "lucide-react";
import { motion } from "motion/react";

export function Home() {
  const menus = [
    {
      path: "/journal",
      title: "Daily Journal",
      description: "Catat perjalanan dan perasaanmu setiap hari",
      icon: <BookHeart className="w-8 h-8 text-rose-500" />,
      color: "bg-rose-100",
      delay: 0.1,
    },
    {
      path: "/emotion",
      title: "Emotion Tracker",
      description: "Lacak emosimu, kenali dirimu lebih baik",
      icon: <SmilePlus className="w-8 h-8 text-amber-500" />,
      color: "bg-amber-100",
      delay: 0.2,
    },
    {
      path: "/community",
      title: "Community Support",
      description: "Kamu tidak sendirian. Yuk saling dukung!",
      icon: <Users className="w-8 h-8 text-sky-500" />,
      color: "bg-sky-100",
      delay: 0.3,
    },
    {
      path: "/ai-support",
      title: "AI Support",
      description: "Teman curhat virtual 24/7 siap mendengar",
      icon: <BotMessageSquare className="w-8 h-8 text-indigo-500" />,
      color: "bg-indigo-100",
      delay: 0.4,
    },
    {
      path: "/emergency",
      title: "Help Emergency",
      description: "Bantuan darurat saat kamu sedang krisis",
      icon: <PhoneCall className="w-8 h-8 text-red-500" />,
      color: "bg-red-100",
      delay: 0.5,
    },
  ];

  return (
    <div className="flex flex-col min-h-full p-6 pb-12 bg-gradient-to-br from-indigo-400 via-purple-400 to-rose-400 relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] right-[-10%] w-64 h-64 bg-yellow-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-[20%] left-[-10%] w-72 h-72 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      <div className="absolute bottom-[-20%] left-[20%] w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>

      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-10 mb-8 relative z-10"
      >
        <div className="inline-flex items-center justify-center p-3 mb-4 rounded-2xl bg-white/20 text-white backdrop-blur-sm shadow-sm border border-white/20">
          <Rocket className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-medium text-white/90 mb-1">
          Hi, Spacer! 👋
        </h2>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-3">
          Welcome to Space To Rest.
        </h1>
        <p className="text-white/80 leading-relaxed text-sm max-w-[280px]">
          Ruang aman untuk pikiranmu. Rehat sejenak, kamu sudah berjuang dengan baik hari ini.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-4 flex-1">
        {menus.map((menu, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: menu.delay + 0.3 }}
          >
            <Link 
              to={menu.path}
              className="flex items-center p-5 bg-white/60 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:bg-white/80 transition-all border border-white/60 group"
            >
              <div className={`flex items-center justify-center w-16 h-16 rounded-2xl ${menu.color} transition-transform group-hover:scale-105 shrink-0`}>
                {menu.icon}
              </div>
              <div className="ml-5">
                <h3 className="text-lg font-semibold text-slate-800 mb-1">{menu.title}</h3>
                <p className="text-sm text-slate-500 leading-snug">{menu.description}</p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
