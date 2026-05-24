import { useState, useRef, useEffect } from "react";
import { Send, BotMessageSquare } from "lucide-react";
import { motion } from "motion/react";

export function AISupport() {
  const [messages, setMessages] = useState([
    { id: 1, isBot: true, text: "Halo! Aku AI Support dari Space To Rest. Aku di sini untuk mendengarkan curhatmu atau memberikan informasi seputar kesehatan mental. Apa yang bisa kubantu hari ini?", time: "10:00" },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const quickActions = [
    "Cara atasi cemas berlebih",
    "Tanda-tanda burnout",
    "Tips tidur nyenyak",
    "Cara meditasi untuk pemula"
  ];

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;
    
    const newMsg = { 
      id: Date.now(), 
      isBot: false, 
      text: text, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      setIsTyping(false);
      
      let botReply = "Aku mengerti perasaanmu. Terima kasih sudah mau berbagi denganku. Menuliskan atau menceritakan perasaan memang butuh keberanian, dan kamu sudah melakukannya dengan baik.";
      
      if (text.toLowerCase().includes("cemas")) {
        botReply = "Kecemasan itu wajar terjadi. Saat merasa cemas, cobalah teknik pernapasan 4-7-8 (tarik napas 4 detik, tahan 7 detik, hembuskan 8 detik). Selain itu, batasi asupan kafein dan cobalah alihkan fokus ke benda-benda di sekitarmu.";
      } else if (text.toLowerCase().includes("burnout")) {
        botReply = "Burnout ditandai dengan kelelahan emosional yang ekstrem, hilangnya motivasi, dan sinisme terhadap pekerjaan/tugas. Jika kamu merasakannya, berikan dirimu waktu istirahat yang benar-benar lepas dari layar dan rutinitas. Jangan ragu mencari bantuan profesional jika dirasa terlalu berat.";
      } else if (text.toLowerCase().includes("tidur")) {
        botReply = "Untuk tidur lebih nyenyak, cobalah membuat jadwal tidur yang teratur, matikan layar gadget 1 jam sebelum tidur, atur suhu kamar agar sejuk, dan hindari makan berat di malam hari. Terkadang membaca buku fisik atau mendengarkan white noise juga sangat membantu.";
      } else if (text.toLowerCase().includes("meditasi")) {
        botReply = "Meditasi dasar sangat mudah! Duduklah di tempat tenang, pejamkan mata, dan fokus pada keluar masuknya napas. Jika pikiranmu mengembara, sadari itu tanpa menghakimi, lalu tarik kembali fokusmu pada napas. Lakukan 5-10 menit saja setiap harinya.";
      }

      setMessages(prev => [...prev, {
        id: Date.now() + 1,
        isBot: true,
        text: botReply,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-indigo-50/30 relative">
      <div className="bg-white p-4 border-b border-slate-100 flex items-center shadow-sm z-10 sticky top-0">
        <div className="w-10 h-10 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mr-3">
          <BotMessageSquare className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-semibold text-slate-800 text-base">Teman Curhat AI</h2>
          <p className="text-xs text-slate-500">Selalu ada untukmu 24/7</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-32">
        {messages.map((msg) => (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id} 
            className={`flex flex-col ${!msg.isBot ? "items-end" : "items-start"}`}
          >
            <div className={`max-w-[85%] p-3.5 rounded-2xl ${
              !msg.isBot 
                ? "bg-indigo-500 text-white rounded-tr-sm" 
                : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm shadow-sm"
            }`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 mx-1">{msg.time}</span>
          </motion.div>
        ))}
        {isTyping && (
          <div className="flex flex-col items-start">
            <div className="bg-white text-slate-700 border border-slate-100 rounded-2xl rounded-tl-sm p-4 shadow-sm flex gap-1.5">
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0 }} className="w-2 h-2 bg-slate-300 rounded-full" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-2 h-2 bg-slate-300 rounded-full" />
              <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.4 }} className="w-2 h-2 bg-slate-300 rounded-full" />
            </div>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Quick Actions */}
      <div className="absolute bottom-[72px] left-0 right-0 px-4 py-2 overflow-x-auto whitespace-nowrap scrollbar-hide flex gap-2 z-10 bg-gradient-to-t from-indigo-50/80 to-transparent pb-3">
        {quickActions.map((action, i) => (
          <button
            key={i}
            onClick={() => handleSend(action)}
            disabled={isTyping}
            className="inline-block px-4 py-2 bg-white border border-indigo-100 text-indigo-600 rounded-full text-xs shadow-sm hover:bg-indigo-50 transition-colors disabled:opacity-50 flex-shrink-0"
          >
            {action}
          </button>
        ))}
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100 z-20">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Ceritakan perasaanmu..."
            className="flex-1 bg-slate-100 border-none rounded-full px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
          />
          <button 
            onClick={() => handleSend(input)}
            disabled={isTyping}
            className="w-12 h-12 flex items-center justify-center bg-indigo-500 text-white rounded-full hover:bg-indigo-600 transition-colors shrink-0 disabled:bg-indigo-300"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
