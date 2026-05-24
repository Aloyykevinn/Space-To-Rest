import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, ChevronDown, ChevronRight, Check, PenLine } from "lucide-react";

export function Journal() {
  const [entries, setEntries] = useState<Array<{
    day: string;
    date: string;
    text: string;
    mood: string;
    isOpen: boolean;
  }>>(() => {
    try {
      const saved = localStorage.getItem('journalEntries');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('journalEntries', JSON.stringify(entries));
  }, [entries]);

  const toggleOpen = (index: number) => {
    setEntries(entries.map((e, i) => i === index ? { ...e, isOpen: !e.isOpen } : e));
  };

  const updateText = (index: number, newText: string) => {
    setEntries(entries.map((e, i) => i === index ? { ...e, text: newText } : e));
  };

  const handleAddNew = () => {
    const newDayIndex = entries.length + 1;
    const newEntry = {
      day: `Catatan ${newDayIndex}`,
      date: "Baru saja",
      text: "",
      mood: "",
      isOpen: true
    };
    setEntries([newEntry, ...entries]);
  };

  return (
    <div className="flex flex-col min-h-full p-6 bg-rose-50/30">
      <div className="flex flex-row justify-between items-center mb-6 sticky top-0 bg-rose-50/90 py-4 backdrop-blur-md z-10 -mx-6 px-6 border-b border-rose-100">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Daily Journal</h2>
          <p className="text-sm text-slate-500 mt-1">Ruang aman untuk ceritamu</p>
        </div>
        {entries.length > 0 && (
          <button 
            onClick={handleAddNew}
            className="flex items-center justify-center px-4 py-2 bg-rose-500 text-white rounded-xl shadow-md shadow-rose-200 hover:bg-rose-600 transition-colors text-sm font-semibold"
          >
            <span className="mr-1">+</span> New
          </button>
        )}
      </div>

      <div className="flex-1 pb-12">
        {entries.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center h-full text-center px-4 mt-20"
          >
            <div className="w-24 h-24 bg-rose-100 text-rose-400 rounded-full flex items-center justify-center mb-6 shadow-inner">
              <PenLine className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-3">Bagaimana harimu, Spacer?</h3>
            <p className="text-slate-500 mb-8 max-w-sm leading-relaxed text-sm">
              Tidak semua hari harus berjalan sempurna. Setiap perasaan yang kamu rasakan itu valid dan berharga. Yuk, luapkan semuanya di sini. Ruang ini aman dan akan selalu mendengarkanmu.
            </p>
            <button
              onClick={handleAddNew}
              className="px-6 py-3 bg-rose-500 text-white rounded-2xl font-semibold shadow-lg shadow-rose-200 hover:bg-rose-600 transition-all active:scale-95 flex items-center gap-2"
            >
              <PenLine className="w-5 h-5" />
              Mulai Tulis Jurnal
            </button>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {entries.map((entry, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`bg-white p-5 rounded-3xl shadow-sm border ${entry.isOpen ? 'border-rose-200 shadow-md' : 'border-slate-100'} flex flex-col gap-4 cursor-pointer hover:shadow-md transition-all`}
              >
                <div className="flex gap-4 items-center" onClick={() => toggleOpen(idx)}>
                  <div className={`flex flex-col items-center justify-center w-14 h-14 rounded-2xl shrink-0 transition-colors ${entry.isOpen || entry.text ? 'bg-rose-500 text-white' : 'bg-rose-100 text-rose-600'}`}>
                    <BookOpen className="w-6 h-6 mb-1" />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="flex justify-between items-center mb-1">
                      <h3 className="font-semibold text-slate-800">{entry.day}</h3>
                      <span className="text-[10px] font-medium text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">{entry.date}</span>
                    </div>
                    {!entry.isOpen && (
                      <p className="text-sm text-slate-600 line-clamp-1 mb-2 truncate">
                        {entry.text || <span className="text-slate-400 italic">Ketuk untuk mulai menulis...</span>}
                      </p>
                    )}
                    {entry.mood && !entry.isOpen && (
                      <div className="inline-block text-[10px] font-medium text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">
                        {entry.mood}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center text-slate-300 shrink-0 ml-2">
                    {entry.isOpen ? <ChevronDown className="w-5 h-5 text-rose-400" /> : <ChevronRight className="w-5 h-5" />}
                  </div>
                </div>

                <AnimatePresence>
                  {entry.isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="pt-2 border-t border-slate-50 mt-2">
                        <textarea
                          value={entry.text}
                          onChange={(e) => updateText(idx, e.target.value)}
                          placeholder="Ceritakan semua yang ada di pikiran dan hatimu saat ini..."
                          className="w-full h-36 p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-rose-400 focus:border-transparent resize-none leading-relaxed"
                          autoFocus
                        />
                        <div className="flex justify-end mt-3">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleOpen(idx);
                            }}
                            className="px-5 py-2.5 bg-rose-500 text-white rounded-xl text-sm font-semibold hover:bg-rose-600 flex items-center gap-2 transition-colors shadow-sm shadow-rose-200"
                          >
                            <Check className="w-4 h-4" /> Simpan Jurnal
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
