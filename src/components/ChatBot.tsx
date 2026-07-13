import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MessageSquare, 
  X, 
  Send, 
  Bot, 
  Sparkles, 
  User, 
  ArrowDownCircle, 
  Loader2,
  AlertCircle 
} from "lucide-react";
import { Language } from "../types";

interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: Date;
}

interface ChatBotProps {
  currentLang: Language;
}

// Translations for all UI strings of the chatbot
const botTranslations = {
  header: {
    ru: "Ассистент Sultanov Berries",
    en: "Sultanov Berries AI",
    uz: "Sultanov Berries Yordamchisi",
    tr: "Sultanov Berries Asistanı",
    zh: "苏丹诺夫浆果智能助理",
  },
  status: {
    ru: "В сети • Отвечает мгновенно",
    en: "Online • Replies instantly",
    uz: "Onlayn • Tez javob beradi",
    tr: "Çevrimiçi • Anında yanıtlar",
    zh: "在线 • 闪电回复",
  },
  welcome: {
    ru: "Здравствуйте! Я виртуальный ассистент Султанова Азамата. Могу подробно ответить на вопросы о наших замороженных ягодах из Кадамжая, вариантах упаковки, условиях оптовой доставки по СНГ и Турции, а также о минимальном заказе. Чем я могу помочь вам сегодня?",
    en: "Hello! I am Azamat Sultanov's virtual AI assistant. I can answer questions about our premium frozen berries from Kadamjay, custom packaging options, reefer delivery terms across the CIS & Turkey, or minimum orders. How can I help you today?",
    uz: "Salom! Men Azamat Sultanovning virtual yordamchisiman. Bizning Qadamjoyda ishlab chiqarilgan premium muzlatilgan mevalarimiz, qadoqlash turlari, MDH va Turkiya bo'ylab yetkazib berish shartlari hamda minimal buyurtma haqidagi savollaringizga batafsil javob bera olaman. Sizga qanday yordam bera olaman?",
    tr: "Merhaba! Ben Azamat Sultanov'un yapay zeka asistanıyım. Kadamjay'dan premium şoklanmış orman meyvelerimiz, ambalaj seçeneklerimiz, BDT ve Türkiye genelinde teslimat koşullarımız veya minimum sipariş miktarı hakkında bilgi verebilirim. Bugün size nasıl yardımcı olabilirim?",
    zh: "您好！我是阿扎马特·苏丹诺夫（Azamat Sultanov）的智能助理。我可以为您详细解答关于我们卡丹泽优质冷冻浆果规格、定制包装、销往独联体及土耳其的冷链运输条款、或最低起订量的问题。今天我能为您做点什么？",
  },
  placeholder: {
    ru: "Напишите сообщение...",
    en: "Type a message...",
    uz: "Xabar yozing...",
    tr: "Mesajınızı yazın...",
    zh: "输入您的咨询问题...",
  },
  tooltip: {
    ru: "Есть вопросы по ягодам? Спросите ИИ!",
    en: "Questions about berries? Ask AI!",
    uz: "Savollaringiz bormi? IIdan so'rang!",
    tr: "Sorunuz mu var? Yapay zekaya sorun!",
    zh: "有采购疑问？点此咨询AI！",
  },
  error: {
    ru: "Не удалось подключиться к серверу AI. Пожалуйста, напишите Азамату напрямую через Telegram/WhatsApp или попробуйте позже.",
    en: "Could not connect to the AI server. Please message Azamat directly via Telegram/WhatsApp or try again later.",
    uz: "AI serveriga ulanib bo'lmadi. Iltimos, Telegram/WhatsApp orqali to'g'ridan-to'g'ri Azamatga yozing yoki keyinroq urinib ko'ring.",
    tr: "Yapay zeka sunucusuna bağlanılamadı. Lütfen doğrudan Telegram/WhatsApp üzerinden Azamat'a yazın veya daha sonra tekrar deneyin.",
    zh: "无法连接到AI服务器。请通过Telegram/WhatsApp直接联系阿扎马特，或稍后再试。",
  },
  suggestTitle: {
    ru: "Частые вопросы:",
    en: "Suggested Questions:",
    uz: "Ko'p so'raladigan savollar:",
    tr: "Önerilen Sorular:",
    zh: "常用咨询问题：",
  }
};

// Suggested questions based on language
const suggestionChips = {
  ru: [
    { text: "Минимальный объем заказа?", q: "Какой минимальный объем оптового заказа и возможен ли сборный груз?" },
    { text: "Характеристики малины", q: "Расскажи подробнее о характеристиках вашей замороженной малины Экстра." },
    { text: "Какая температура доставки?", q: "При какой температуре вы доставляете ягоды в рефрижераторах?" },
    { text: "Кто такой Азамат?", q: "Кто такой Азамат Султанов и где находится ваше производство?" }
  ],
  en: [
    { text: "Minimum order volume?", q: "What is the minimum wholesale order volume, and is a consolidated shipment possible?" },
    { text: "Raspberry specifications", q: "Tell me more about the technical specifications and packaging of your Extra Grade frozen Raspberry." },
    { text: "Shipping temperature?", q: "What is the strict temperature control standard during reefer truck transit?" },
    { text: "Where is the factory?", q: "Where is your production facility located and who is Azamat Sultanov?" }
  ],
  uz: [
    { text: "Minimal buyurtma hajmi?", q: "Eng kam ulgurji buyurtma hajmi qancha va guruhli yuk imkoni bormi?" },
    { text: "Malina xususiyatlari", q: "Muzlatilgan ekstra-sinf malinangizning xarakteristikalari va qadoqlanishi haqida gapiring." },
    { text: "Yetkazib berish harorati?", q: "Refrijerator mashinalarida mevalar qanday haroratda yetkaziladi?" },
    { text: "Zavod qayerda joylashgan?", q: "Sizning ishlab chiqarish korxonangiz qayerda va Azamat Sultanov kim?" }
  ],
  tr: [
    { text: "Minimum sipariş miktarı?", q: "Minimum toptan sipariş hacmi nedir ve grupaj yük mümkün müdür?" },
    { text: "Ahududu özellikleri", q: "Ekstra kalite dondurulmuş ahududunuzun teknik özellikleri ve paketleme seçenekleri nelerdir?" },
    { text: "Taşıma sıcaklığı nedir?", q: "Soğutmalı tırlarınızda taşıma esnasında sıcaklık rejimi nasıl kontrol ediliyor?" },
    { text: "Fabrika nerede?", q: "Üretim tesisiniz tam olarak nerede ve Azamat Sultanov kimdir?" }
  ],
  zh: [
    { text: "最低起订量是多少？", q: "大宗批发的最低起订量是多少？支持拼箱（混装）发货吗？" },
    { text: "红树莓的产品规格", q: "请介绍一下你们特级冷冻红树莓的技术规格、品种和包装选项。" },
    { text: "冷链运输的温度？", q: "你们的冷藏冷冻车在运输途中执行怎样的温度控制标准？" },
    { text: "加工厂在哪里？", q: "你们的浆果加工厂建在哪里？企业负责人阿扎马特是谁？" }
  ]
};

export default function ChatBot({ currentLang }: ChatBotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Load welcome message on mount & on language change
  useEffect(() => {
    const defaultWelcome: ChatMessage = {
      id: "welcome-msg",
      sender: "bot",
      text: botTranslations.welcome[currentLang] || botTranslations.welcome.ru,
      timestamp: new Date()
    };
    setMessages([defaultWelcome]);
  }, [currentLang]);

  // Trigger floating tooltip after a small delay on load
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isOpen) {
        setShowTooltip(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, [isOpen]);

  // Automatically scroll chat to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isLoading]);

  const handleToggle = () => {
    setIsOpen(!isOpen);
    setShowTooltip(false);
    setHasNewMessage(false);
  };

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: textToSend.trim(),
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsLoading(true);
    setErrorStatus(null);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: userMsg.text,
          currentLang: currentLang,
          history: messages.slice(1) // exclude initial welcome message to avoid bloat
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to communicate with advisor.");
      }

      const data = await response.json();
      
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: "bot",
        text: data.text || "...",
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      console.error("ChatBot error:", err);
      setErrorStatus(err.message || botTranslations.error[currentLang]);
      
      const systemErrorMsg: ChatMessage = {
        id: `error-${Date.now()}`,
        sender: "bot",
        text: botTranslations.error[currentLang] || botTranslations.error.ru,
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, systemErrorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSendMessage(inputText);
    }
  };

  const activeChips = suggestionChips[currentLang] || suggestionChips.ru;

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-sans">
        
        {/* Entrance Welcome Tooltip Bubble */}
        <AnimatePresence>
          {showTooltip && !isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 15, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs py-2.5 px-4 rounded-2xl shadow-2xl max-w-xs relative text-right"
            >
              <button 
                onClick={() => setShowTooltip(false)}
                className="absolute top-1 left-1.5 p-0.5 text-slate-500 hover:text-slate-300 cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
              <div className="flex items-center gap-1.5 text-rose-400 font-bold mb-1 pl-3">
                <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                <span>Azamat's AI Advisor</span>
              </div>
              <p className="leading-snug">
                {botTranslations.tooltip[currentLang] || botTranslations.tooltip.ru}
              </p>
              {/* Arrow pointer */}
              <div className="absolute right-6 -bottom-1.5 w-3 h-3 bg-slate-900 border-r border-b border-slate-800 transform rotate-45" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pulsing indicator if there is a pending state or reminder */}
        <div className="relative">
          <button
            onClick={handleToggle}
            className={`h-14 w-14 rounded-full flex items-center justify-center text-white shadow-2xl cursor-pointer transition-all duration-300 transform hover:scale-110 active:scale-95 ${
              isOpen 
                ? "bg-slate-800 border border-slate-700 hover:bg-slate-700" 
                : "bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 shadow-rose-950/40"
            }`}
            id="chatbot-floating-button"
            aria-label="Toggle chatbot helper"
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <div className="relative">
                <MessageSquare className="h-6 w-6" />
                {/* Glowing Notification Dot */}
                {!isOpen && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-cyan-500"></span>
                  </span>
                )}
              </div>
            )}
          </button>
        </div>

        {/* Chat window panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.92 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden w-[340px] sm:w-[400px] h-[550px] border-slate-800/80 mb-2 relative"
              id="chatbot-window-panel"
            >
              {/* Header */}
              <div className="bg-slate-950 border-b border-slate-850 px-5 py-4 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-rose-600 to-rose-950 flex items-center justify-center border border-rose-500/30">
                    <Bot className="h-5 w-5 text-rose-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-black text-white tracking-tight">
                      {botTranslations.header[currentLang] || botTranslations.header.ru}
                    </h4>
                    <span className="text-[10px] text-emerald-400 font-medium tracking-wide flex items-center gap-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
                      <span>{botTranslations.status[currentLang] || botTranslations.status.ru}</span>
                    </span>
                  </div>
                </div>
                <button
                  onClick={handleToggle}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 transition-colors cursor-pointer"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>

              {/* Message scroll list */}
              <div 
                className="flex-1 overflow-y-auto p-4 space-y-4"
                ref={scrollContainerRef}
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex gap-2.5 max-w-[85%] ${
                      msg.sender === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    {/* Icon tag */}
                    <div className={`h-7 w-7 rounded-full shrink-0 flex items-center justify-center text-xs ${
                      msg.sender === "user" 
                        ? "bg-slate-800 text-slate-300 border border-slate-700" 
                        : "bg-rose-950/50 text-rose-300 border border-rose-900/40"
                    }`}>
                      {msg.sender === "user" ? <User className="h-3.5 w-3.5" /> : <Bot className="h-3.5 w-3.5" />}
                    </div>

                    {/* Speech Bubble */}
                    <div
                      className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed whitespace-pre-wrap shadow-md ${
                        msg.sender === "user"
                          ? "bg-rose-600 text-white rounded-tr-none font-medium"
                          : msg.id.startsWith("error-")
                            ? "bg-red-950/30 border border-red-900/40 text-red-200 rounded-tl-none flex items-start gap-2"
                            : "bg-slate-950/60 border border-slate-850 text-slate-200 rounded-tl-none font-medium"
                      }`}
                    >
                      {msg.id.startsWith("error-") && <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />}
                      <span>{msg.text}</span>
                    </div>
                  </div>
                ))}

                {/* Thinking loader */}
                {isLoading && (
                  <div className="flex gap-2.5 max-w-[80%] mr-auto items-center animate-pulse">
                    <div className="h-7 w-7 rounded-full bg-rose-950/50 text-rose-300 border border-rose-900/40 flex items-center justify-center">
                      <Bot className="h-3.5 w-3.5" />
                    </div>
                    <div className="bg-slate-950/60 border border-slate-850 p-3.5 rounded-2xl rounded-tl-none flex items-center gap-2">
                      <Loader2 className="h-3.5 w-3.5 text-rose-500 animate-spin" />
                      <span className="text-xs text-slate-400 font-mono">thinking...</span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggestions Panel */}
              <div className="px-4 py-2 border-t border-slate-850 bg-slate-950/40 shrink-0">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-bold block mb-1.5">
                  {botTranslations.suggestTitle[currentLang] || botTranslations.suggestTitle.ru}
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto no-scrollbar py-0.5">
                  {activeChips.map((chip, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSendMessage(chip.q)}
                      disabled={isLoading}
                      className="text-[10px] sm:text-xs bg-slate-850 hover:bg-rose-950/30 hover:text-rose-300 hover:border-rose-900/40 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800 transition-all cursor-pointer whitespace-nowrap disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                      {chip.text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Input Form Footer */}
              <div className="p-4 bg-slate-950 border-t border-slate-850 shrink-0 flex gap-2 items-center">
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={handleKeyPress}
                  disabled={isLoading}
                  placeholder={botTranslations.placeholder[currentLang] || botTranslations.placeholder.ru}
                  className="flex-1 h-10 px-4 bg-slate-900 border border-slate-800 rounded-xl text-xs sm:text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-600 disabled:opacity-50"
                  id="chatbot-input-field"
                />
                <button
                  onClick={() => handleSendMessage(inputText)}
                  disabled={!inputText.trim() || isLoading}
                  className="h-10 w-10 rounded-xl bg-rose-600 hover:bg-rose-500 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  id="chatbot-send-button"
                  aria-label="Send message"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </>
  );
}
