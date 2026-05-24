import { useState, useRef, useEffect } from "react";
import { Send, Users } from "lucide-react";

export function Community() {
  const [messages, setMessages] = useState([
    { id: 1, user: "Dina", isMe: false, text: "Hai semua! Gimana harinya? Ada yang lagi ngerasa capek banget gak sih hari ini?", time: "09:45" },
    { id: 2, user: "Rara", isMe: false, text: "Halo semuanya, hari ini aku merasa agak cemas soal kuliah 🥺", time: "10:00" },
    { id: 3, user: "Bima", isMe: false, text: "Semangat Rara! Wajar kok merasa cemas, coba tarik napas pelan-pelan ya. Semangat juga buat Dina, istirahat dulu gih.", time: "10:02" },
    { id: 4, user: "Sari", isMe: false, text: "Setuju sama Bima. Kalian udah melakukan yang terbaik sejauh ini! ✨ Jangan lupa minum air putih yaa.", time: "10:05" },
    { id: 5, user: "Agus", isMe: false, text: "Ada yang punya playlist lagu tenang buat nugas ga? Lagi butuh ketenangan nih", time: "10:15" },
    { id: 6, user: "Dina", isMe: false, text: "Aku biasanya dengerin lo-fi hip hop di YouTube Gus, ngebantu banget buat fokus 😊", time: "10:18" },
    { id: 7, user: "Tia", isMe: false, text: "Aku biasanya dengerin suara hujan! Bikin ati adem banget 🌧️", time: "10:20" },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { 
      id: Date.now(), 
      user: "Kamu", 
      isMe: true, 
      text: input, 
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }]);
    setInput("");
  };

  return (
    <div className="flex flex-col h-full bg-sky-50/30 relative">
      <div className="bg-white p-4 border-b border-slate-100 flex items-center shadow-sm z-10 sticky top-0">
        <div className="w-10 h-10 bg-sky-100 text-sky-600 rounded-full flex items-center justify-center mr-3">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-semibold text-slate-800 text-base">Ruang Saling Dukung</h2>
          <p className="text-xs text-slate-500">32 orang online</p>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-24">
        <div className="text-center text-xs text-slate-400 my-4 bg-slate-100/50 w-fit mx-auto px-3 py-1 rounded-full">
          Hari ini
        </div>
        {messages.map((msg) => (
          <div key={msg.id} className={`flex flex-col ${msg.isMe ? "items-end" : "items-start"}`}>
            {!msg.isMe && <span className="text-xs text-slate-500 ml-2 mb-1">{msg.user}</span>}
            <div className={`max-w-[80%] p-3 rounded-2xl ${
              msg.isMe 
                ? "bg-sky-500 text-white rounded-tr-sm" 
                : "bg-white text-slate-700 border border-slate-100 rounded-tl-sm shadow-sm"
            }`}>
              <p className="text-sm leading-relaxed">{msg.text}</p>
            </div>
            <span className="text-[10px] text-slate-400 mt-1 mx-1">{msg.time}</span>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ketik dukunganmu..."
            className="flex-1 bg-slate-100 border-none rounded-full px-4 py-3 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
          />
          <button 
            onClick={handleSend}
            className="w-12 h-12 flex items-center justify-center bg-sky-500 text-white rounded-full hover:bg-sky-600 transition-colors shrink-0"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
