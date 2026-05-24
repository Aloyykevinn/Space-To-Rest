import { Phone, AlertCircle, ShieldAlert, UserRound } from "lucide-react";
import { motion } from "motion/react";

export function Emergency() {
  const doctors = [
    {
      name: "dr. Andi Wijaya, Sp.KJ",
      role: "Psikiater Dewasa",
      hospital: "RS Jiwa Nasional",
      number: "0811-1234-5678",
      color: "bg-red-500",
      lightColor: "bg-red-50",
      textColor: "text-red-600"
    },
    {
      name: "Siska Saraswati, M.Psi.",
      role: "Psikolog Klinis",
      hospital: "Klinik Sehat Jiwa",
      number: "0812-9876-5432",
      color: "bg-orange-500",
      lightColor: "bg-orange-50",
      textColor: "text-orange-600"
    },
    {
      name: "dr. Budi Santoso, Sp.KJ",
      role: "Psikiater Anak & Remaja",
      hospital: "RS Harapan Bunda",
      number: "0813-5555-6666",
      color: "bg-teal-500",
      lightColor: "bg-teal-50",
      textColor: "text-teal-600"
    },
    {
      name: "Dina Oktavia, M.Psi.",
      role: "Psikolog Keluarga",
      hospital: "Pusat Konseling Pulih",
      number: "0814-7777-8888",
      color: "bg-green-500",
      lightColor: "bg-green-50",
      textColor: "text-green-600"
    },
    {
      name: "dr. Eka Pratama, Sp.KJ",
      role: "Psikiater Umum",
      hospital: "RS Medika Utama",
      number: "0815-1122-3344",
      color: "bg-indigo-500",
      lightColor: "bg-indigo-50",
      textColor: "text-indigo-600"
    },
    {
      name: "Fandi Ahmad, M.Psi.",
      role: "Konselor Trauma & Karir",
      hospital: "Bina Mental Clinic",
      number: "0816-9999-0000",
      color: "bg-blue-500",
      lightColor: "bg-blue-50",
      textColor: "text-blue-600"
    }
  ];

  return (
    <div className="flex flex-col min-h-full p-6 bg-red-50/30">
      <div className="flex flex-col items-center justify-center text-center mt-6 mb-8">
        <div className="w-16 h-16 bg-red-100 text-red-500 rounded-full flex items-center justify-center mb-4">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-800">Bantuan Profesional</h2>
        <p className="text-sm text-slate-600 mt-2 max-w-xs">
          Jika kamu merasa dalam krisis atau butuh bantuan lebih lanjut, segera hubungi tenaga profesional di bawah ini.
        </p>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-red-500 rounded-3xl p-5 mb-6 text-white shadow-lg shadow-red-200 flex flex-col gap-3 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-black/5 rounded-full -ml-8 -mb-8" />
        
        <div className="relative z-10 flex items-start gap-4">
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center shrink-0 backdrop-blur-sm">
            <Phone className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-lg leading-tight mb-1">Hotline Darurat Wajib</h3>
            <p className="text-red-100 text-xs mb-3">Layanan SEJIWA (Kemenkes RI) - Bebas pulsa 24 jam untuk krisis kesehatan mental & pencegahan bunuh diri.</p>
            <a 
              href="tel:119" 
              className="inline-flex items-center justify-center bg-white text-red-600 px-5 py-2.5 rounded-xl font-bold text-sm hover:bg-red-50 transition-colors shadow-sm"
            >
              Hubungi 119 ext 8
            </a>
          </div>
        </div>
      </motion.div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex gap-3 mb-6">
        <AlertCircle className="w-6 h-6 text-amber-500 shrink-0" />
        <p className="text-xs text-amber-700 leading-relaxed">
          Semua spesialis di bawah ini adalah profesional tersertifikasi yang siap mendengarkan dan membantumu.
        </p>
      </div>

      <div className="space-y-4 pb-8">
        {doctors.map((doc, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 group"
          >
            <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${doc.lightColor} ${doc.textColor} shrink-0`}>
              <UserRound className="w-5 h-5" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-slate-800">{doc.name}</h3>
              <p className="text-xs font-medium text-slate-500 mb-1">{doc.role} • {doc.hospital}</p>
              <p className="text-sm font-medium text-slate-700">{doc.number}</p>
            </div>
            <a 
              href={`tel:${doc.number.replace(/\D/g,'')}`}
              className={`flex items-center justify-center w-10 h-10 ${doc.color} text-white rounded-full shadow-sm hover:opacity-90 transition-opacity shrink-0`}
            >
              <Phone className="w-4 h-4" />
            </a>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
