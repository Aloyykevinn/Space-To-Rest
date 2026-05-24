import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Smile, Frown, Angry, Sparkles, Zap, Laugh, Brain, CloudLightning, Heart, CheckCircle2, History, Plus } from "lucide-react";

export function Emotion() {
  const emotions = [
    { id: 1, label: "Senang", icon: Smile, color: "text-green-500", bg: "bg-green-100", border: "border-green-500" },
    { id: 2, label: "Sedih", icon: Frown, color: "text-blue-500", bg: "bg-blue-100", border: "border-blue-500" },
    { id: 3, label: "Marah", icon: Angry, color: "text-red-500", bg: "bg-red-100", border: "border-red-500" },
    { id: 4, label: "Excited", icon: Sparkles, color: "text-yellow-500", bg: "bg-yellow-100", border: "border-yellow-500" },
    { id: 5, label: "Ga Nyangka", icon: Zap, color: "text-orange-500", bg: "bg-orange-100", border: "border-orange-500" },
    { id: 6, label: "Lucu", icon: Laugh, color: "text-teal-500", bg: "bg-teal-100", border: "border-teal-500" },
    { id: 7, label: "Pusing", icon: Brain, color: "text-indigo-500", bg: "bg-indigo-100", border: "border-indigo-500" },
    { id: 8, label: "Badmood", icon: CloudLightning, color: "text-slate-500", bg: "bg-slate-200", border: "border-slate-500" },
    { id: 9, label: "Terharu", icon: Heart, color: "text-pink-500", bg: "bg-pink-100", border: "border-pink-500" },
  ];

  const [history, setHistory] = useState<Array<{
    id: number;
    emotionId: number;
    note: string;
    date: string;
    time: string;
  }>>(() => {
    try {
      const saved = localStorage.getItem('emotionHistory');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('emotionHistory', JSON.stringify(history));
  }, [history]);

  const [view, setView] = useState<'track' | 'overview'>('track');
  const [selected, setSelected] = useState<number | null>(null);
  const [note, setNote] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected !== null) {
      setSubmitted(true);
      setTimeout(() => {
        const newEntry = {
          id: Date.now(),
          emotionId: selected,
          note: note,
          date: "Hari ini",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setHistory([newEntry, ...history]);
        setSubmitted(false);
        setSelected(null);
        setNote("");
        setView('overview');
      }, 2500);
    }
  };

  const getEmotion = (id: number) => emotions.find(e => e.id === id) || emotions[0];

  return (
    <div className="flex flex-col min-h-full p-6 bg-amber-50/30 relative">
      <div className="flex flex-col mb-4 sticky top-0 bg-amber-50/90 py-4 backdrop-blur-md z-10 -mx-6 px-6 border-b border-amber-100/50">
        <h2 className="text-2xl font-bold text-slate-800">Emotion Tracker</h2>
        <p className="text-sm text-slate-500 mt-1">Kenali dan catat perasaanmu</p>

        {!submitted && (
          <div className="flex bg-amber-100/50 p-1 rounded-xl mt-5">
            <button 
              onClick={() => setView('overview')} 
              className={`flex items-center justify-center gap-2 flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${view === 'overview' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <History className="w-4 h-4" /> Riwayat
            </button>
            <button 
              onClick={() => { setView('track'); setSelected(null); setNote(""); }} 
              className={`flex items-center justify-center gap-2 flex-1 py-2 text-sm font-semibold rounded-lg transition-all ${view === 'track' ? 'bg-white text-amber-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Plus className="w-4 h-4" /> Catat Baru
            </button>
          </div>
        )}
      </div>

      {!submitted ? (
        <div className="flex-1 flex flex-col pb-12">
          {view === 'track' ? (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex-1 flex flex-col"
            >
              <p className="text-slate-600 text-sm mb-4 font-medium text-center">Pilih emoticon yang paling mewakili hatimu saat ini</p>
              <div className="grid grid-cols-3 gap-3">
                {emotions.map((emo) => {
                  const Icon = emo.icon;
                  return (
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.95 }}
                      key={emo.id}
                      onClick={() => setSelected(selected === emo.id ? null : emo.id)}
                      className={`flex flex-col items-center justify-center p-4 rounded-3xl transition-all ${
                        selected === emo.id
                          ? `${emo.bg} ${emo.border} border-2 shadow-md`
                          : "bg-white border-2 border-transparent shadow-sm hover:shadow-md"
                      }`}
                    >
                      <div className={`${emo.color} mb-2`}><Icon className="w-8 h-8" /></div>
                      <span className={`text-xs font-semibold text-center ${selected === emo.id ? emo.color : "text-slate-600"}`}>
                        {emo.label}
                      </span>
                    </motion.button>
                  )
                })}
              </div>

              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 overflow-hidden"
                  >
                    <div className="pt-2 pb-1">
                      <textarea
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder={`Kenapa kamu merasa ${getEmotion(selected).label.toLowerCase()} hari ini? (Opsional, tapi menuliskannya bisa bikin lega loh!)`}
                        className="w-full h-28 p-4 bg-white border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none shadow-sm leading-relaxed"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <button
                onClick={handleSubmit}
                disabled={selected === null}
                className={`w-full mt-6 py-4 rounded-2xl font-semibold text-base transition-all ${
                  selected !== null
                    ? "bg-amber-500 text-white shadow-lg shadow-amber-200 hover:bg-amber-600"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                Simpan Perasaan
              </button>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              {history.length === 0 ? (
                <div className="text-center py-10">
                  <p className="text-slate-500 text-sm">Belum ada catatan riwayat perasaan.</p>
                </div>
              ) : (
                history.map((entry, idx) => {
                  const emo = getEmotion(entry.emotionId);
                  const Icon = emo.icon;
                  return (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      key={entry.id}
                      className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex flex-col gap-3 hover:shadow-md transition-shadow"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${emo.bg} ${emo.color}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-800 text-base">{emo.label}</h3>
                          <div className="flex items-center gap-2 text-[10px] text-slate-400 font-medium mt-0.5">
                            <span className="bg-slate-100 px-2 py-0.5 rounded-full">{entry.date}</span>
                            <span>{entry.time}</span>
                          </div>
                        </div>
                      </div>
                      {entry.note && (
                        <div className="mt-2 bg-slate-50 p-4 rounded-2xl text-sm text-slate-600 leading-relaxed border border-slate-100">
                          "{entry.note}"
                        </div>
                      )}
                    </motion.div>
                  )
                })
              )}
            </motion.div>
          )}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex-1 flex flex-col items-center justify-center -mt-20"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-500 mb-6">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h3 className="text-xl font-bold text-slate-800 mb-2">Berhasil Disimpan!</h3>
          <p className="text-center text-slate-500 px-4 text-sm max-w-xs">
            Terima kasih sudah mengenali dan menerima perasaanmu hari ini. Kamu hebat!
          </p>
        </motion.div>
      )}
    </div>
  );
}
