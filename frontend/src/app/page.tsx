'use client';

import React, { useState, useEffect } from 'react';

// Image URL helper to support Strapi relative URLs
const getImageUrl = (mediaField: any, fallback: string) => {
  if (!mediaField) return fallback;
  const url = mediaField.url || 
              mediaField.attributes?.url ||
              mediaField.data?.url || 
              mediaField.data?.attributes?.url;
  if (!url) return fallback;
  if (url.startsWith('/')) {
    const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
    const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
    return `${cleanBaseUrl}${url}`;
  }
  return url;
};

export default function Home() {
  // Navigation & States
  const [activeTab, setActiveTab] = useState<'resilience' | 'cloud' | 'security'>('resilience');
  const [openStep, setOpenStep] = useState<number>(1);
  const [brandSearch, setBrandSearch] = useState('');
  const [activeTestimonial, setActiveTestimonial] = useState<number>(0);

  // CMS Data State
  const [cmsData, setCmsData] = useState<any>(null);

  // Lead Capture Modal / Form
  const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ name: '', email: '', company: '', phone: '', category: 'Data Resilience & Cyber Recovery (Commvault / ExaGrid)', message: '' });
  const [isLeadCaptured, setIsLeadCaptured] = useState(false);

  // Newsletter Sub
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  // Chatbot states (preserved float UI)
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'assistant', text: 'Chào mừng bạn đến với UNITAS Việt Nam! Tôi là trợ lý AI có thể giải đáp các thông tin về giải pháp Commvault, ExaGrid, VergeOS hoặc hỗ trợ đăng ký PoC. Bạn cần tôi hỗ trợ gì hôm nay?' }
  ]);
  const [chatInput, setChatInput] = useState('');

  // Fetch Homepage Configurations from Strapi CMS on Mount
  const [partners, setPartners] = useState<any[]>([]);

  useEffect(() => {
    const fetchCmsData = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
        const res = await fetch(`${cleanBaseUrl}/api/homepage?populate=*`);
        if (res.ok) {
          const json = await res.json();
          if (json && json.data) {
            const dataObj = json.data.attributes || json.data;
            setCmsData(dataObj);
          }
        }
      } catch (err) {
        console.warn('Strapi CMS offline or unauthorized, using local static assets:', err);
      }
    };

    const fetchPartners = async () => {
      try {
        const baseUrl = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
        const cleanBaseUrl = baseUrl.endsWith('/') ? baseUrl.slice(0, -1) : baseUrl;
        const res = await fetch(`${cleanBaseUrl}/api/partners?populate=*`);
        if (res.ok) {
          const json = await res.json();
          if (json && json.data) {
            setPartners(json.data);
          }
        }
      } catch (err) {
        console.warn('Strapi partners API offline or unauthorized:', err);
      }
    };

    fetchCmsData();
    fetchPartners();
  }, []);

  // HTML5 Canvas Interactive Constellation Background Animation
  useEffect(() => {
    const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particles config
    const particles: Array<{ x: number; y: number; vx: number; vy: number; radius: number }> = [];
    const particleCount = 75;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.95,
        vy: (Math.random() - 0.5) * 0.95,
        radius: Math.random() * 2 + 1,
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(243, 112, 33, 0.9)';
      ctx.strokeStyle = 'rgba(243, 112, 33, 0.32)';
      ctx.lineWidth = 1.3;

      for (let i = 0; i < particleCount; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        // Bounce on boundaries
        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fill();

        for (let j = i + 1; j < particleCount; j++) {
          const p2 = particles[j];
          const dist = Math.hypot(p1.x - p2.x, p1.y - p2.y);
          if (dist < 155) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }
      }
      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // Handlers
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!leadForm.name || !leadForm.email || !leadForm.company) return;

    try {
      const res = await fetch('http://localhost:3001/api/leads/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: leadForm.name,
          email: leadForm.email,
          company: leadForm.company,
          phone: leadForm.phone,
          source_channel: 'UNITAS Portal Form',
          notes: `Quan tâm: ${leadForm.category}. Lời nhắn: ${leadForm.message}`
        }),
      });
      const data = await res.json();
      if (data.success) {
        setIsLeadCaptured(true);
        setTimeout(() => {
          setIsLeadModalOpen(false);
          setIsLeadCaptured(false);
          setLeadForm({ name: '', email: '', company: '', phone: '', category: 'Data Resilience & Cyber Recovery (Commvault / ExaGrid)', message: '' });
        }, 2500);
      }
    } catch (err) {
      console.warn('Backend link offline, simulating locally:', err);
      setIsLeadCaptured(true);
      setTimeout(() => {
        setIsLeadModalOpen(false);
        setIsLeadCaptured(false);
        setLeadForm({ name: '', email: '', company: '', phone: '', category: 'Data Resilience & Cyber Recovery (Commvault / ExaGrid)', message: '' });
      }, 2500);
    }
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setIsSubscribed(true);
    setTimeout(() => {
      setNewsletterEmail('');
      setIsSubscribed(false);
    }, 3000);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatMessages((prev) => [...prev, { sender: 'user', text: userText }]);
    setChatInput('');

    setTimeout(async () => {
      try {
        const res = await fetch('http://localhost:3001/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: userText }),
        });
        const data = await res.json();
        if (data.reply) {
          setChatMessages((prev) => [...prev, { sender: 'assistant', text: data.reply }]);
          return;
        }
      } catch (err) {
        console.warn('Backend AI offline, using fallback responses:', err);
      }

      // Fallback
      let reply = "Cảm ơn bạn đã liên hệ. Yêu cầu của bạn đã được chuyển tới bộ phận kỹ thuật / kinh doanh của UNITAS Việt Nam để xử lý và phản hồi trong thời gian sớm nhất.";
      const textLower = userText.toLowerCase();
      if (textLower.includes('exagrid') || textLower.includes('rtl')) {
        reply = "Giải pháp ExaGrid Tiered Backup Storage sở hữu vùng Landing Zone khôi phục dữ liệu siêu tốc cùng tính năng Retention Time-Lock (RTL) giúp cô lập dữ liệu dự phòng khỏi ransomware bằng cơ chế bất biến (immutability) trì hoãn xóa.";
      } else if (textLower.includes('commvault') || textLower.includes('resilience')) {
        reply = "Commvault mang lại giải pháp quản trị, bảo vệ dữ liệu đám mây lai (Hybrid Cloud Resilience) hoàn hảo, tích hợp Cleanroom Recovery giúp dò tìm điểm sạch để phục hồi hệ thống không nhiễm mã độc.";
      } else if (textLower.includes('verge') || textLower.includes('ảo hóa') || textLower.includes('vmware')) {
        reply = "VergeOS là hệ sinh thái siêu hội tụ (HCI) thay thế VMware xuất sắc, giúp gộp Hypervisor, Storage, Network vào 1 codebase chạy bare-metal giúp tối ưu hóa lên tới 40-50% chi phí bản quyền.";
      }
      setChatMessages((prev) => [...prev, { sender: 'assistant', text: reply }]);
    }, 600);
  };

  // Vendor Lookup database for search widget
  const brandDatabase = [
    { name: 'Commvault', segment: 'Data Resilience & Protect (Leader)' },
    { name: 'ExaGrid', segment: 'Data Resilience & Tiered Storage (Specialist)' },
    { name: 'Verge.IO', segment: 'Hạ Tầng Cloud & HCI Virtualization (Strategic Partner)' },
    { name: 'Veeam', segment: 'Data Protection & Backup Compatibility' },
    { name: 'VMware', segment: 'Hạ Tầng Ảo Hóa Enterprise' },
    { name: 'AWS S3', segment: 'Cloud Storage & Archive Target' },
    { name: 'Robusta', segment: 'Đào Tạo & Tư Vấn Công Nghệ (Đơn vị thành viên)' }
  ];

  const defaultPartners = [
    { name: 'NEXSAN', logo: null },
    { name: 'DDN', logo: null },
    { name: 'TINTRI', logo: null },
    { name: 'MINIO', logo: null },
    { name: 'KELA', logo: null },
    { name: 'ULTRA RED', logo: null },
    { name: 'SAFOUS', logo: null },
  ];

  const partnersList = (partners && partners.length > 0)
    ? partners.map((item: any) => {
        const attrs = item.attributes || item;
        return {
          name: attrs.name || 'Partner',
          logo: getImageUrl(attrs.logo, '')
        };
      })
    : defaultPartners;

  const searchResults = brandSearch.trim()
    ? brandDatabase.filter(b => b.name.toLowerCase().includes(brandSearch.toLowerCase()))
    : [];

  return (
    <div className="min-h-screen text-[#f1f5f9] font-sans antialiased overflow-x-hidden relative animated-gradient bg-[#070e1b]">

      {/* Dynamic Style Blocks for Keyframe Animations */}
      <style>{`
        @keyframes gradientShift {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animated-gradient {
          background: linear-gradient(-45deg, #070e1b, #0f1c3f, #2c1654, #3e1b10, #070e1b);
          background-size: 300% 300%;
          animation: gradientShift 16s ease infinite;
        }

        @keyframes floatBlob1 {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          33% { transform: translate(120px, -90px) scale(1.3) rotate(120deg); }
          66% { transform: translate(-80px, 50px) scale(0.85) rotate(240deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(360deg); }
        }
        @keyframes floatBlob2 {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          50% { transform: translate(-140px, 100px) scale(1.4) rotate(-180deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(-360deg); }
        }
        @keyframes floatBlob3 {
          0% { transform: translate(0px, 0px) scale(1) rotate(0deg); }
          33% { transform: translate(80px, 80px) scale(0.9) rotate(90deg); }
          66% { transform: translate(-100px, -70px) scale(1.2) rotate(180deg); }
          100% { transform: translate(0px, 0px) scale(1) rotate(360deg); }
        }
        .animate-aurora-1 {
          animation: floatBlob1 18s infinite alternate ease-in-out;
        }
        .animate-aurora-2 {
          animation: floatBlob2 22s infinite alternate ease-in-out;
        }
        .animate-aurora-3 {
          animation: floatBlob3 15s infinite alternate ease-in-out;
        }

        /* Seamless Infinite Logo Marquee */
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-scroll {
          display: flex;
          width: max-content;
          animation: marquee 24s linear infinite;
        }
      `}</style>

      {/* HEADER NAVIGATION */}
      <header className="sticky top-0 z-40 bg-[#070e1b]/90 backdrop-blur-md border-b border-slate-800/80 py-4 px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 cursor-pointer">
          {cmsData && cmsData.logo ? (
            <img
              src={getImageUrl(cmsData.logo, '')}
              alt="UNITAS Logo"
              className="h-10 w-auto object-contain animate-fadeIn"
            />
          ) : (
            <div className="w-10 h-10 rounded bg-[#f37021] flex items-center justify-center font-black text-white text-lg flex-shrink-0">
              U
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-extrabold text-base tracking-wider uppercase text-white font-sans leading-none">

            </span>
            <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mt-0.5 leading-none">

            </span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex gap-10 text-sm font-bold uppercase tracking-wider text-slate-350 font-sans">
          <a href="#about" className="hover:text-[#f37021] hover:scale-105 transition-all duration-200">Giới Thiệu</a>
          <a href="#solutions" className="hover:text-[#f37021] hover:scale-105 transition-all duration-200">Hệ Sinh Thái Giải Pháp</a>
          <a href="#partner" className="hover:text-[#f37021] hover:scale-105 transition-all duration-200">Yêu Cầu Hợp Tác</a>
          <a href="#footer" className="hover:text-[#f37021] hover:scale-105 transition-all duration-200">Liên Hệ</a>
        </nav>

        {/* Action Button */}
        <div>
          <button
            onClick={() => setIsLeadModalOpen(true)}
            className="text-sm font-bold uppercase tracking-wider text-white bg-[#f37021] hover:bg-[#d95d10] hover:shadow-[0_0_20px_rgba(243,112,33,0.6)] transition-all duration-300 py-3 px-6 rounded"
          >
            Nhận Demo & Tư Vấn
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-28 px-6 md:px-12 max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">

        {/* Animated Aurora Wavy Background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-10 left-12 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-[#f37021]/30 to-[#ea580c]/20 blur-[100px] animate-aurora-1"></div>
          <div className="absolute bottom-16 right-20 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-cyan-500/30 to-blue-600/20 blur-[120px] animate-aurora-2"></div>
          <div className="absolute top-20 right-1/3 w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-purple-500/25 to-indigo-600/20 blur-[90px] animate-aurora-3"></div>
        </div>

        {/* Constellation animated canvas background layered above waves */}
        <canvas id="hero-canvas" className="absolute inset-0 w-full h-full pointer-events-none opacity-60 z-0"></canvas>

        <div className="lg:col-span-7 flex flex-col gap-6 relative z-10">
          <div className="text-xs font-mono font-bold tracking-wider text-[#f37021] uppercase border border-[#f37021]/30 py-1.5 px-4 w-max bg-[#f37021]/5 rounded">
            10+ Năm Kinh Nghiệm Phân Phối Giá Trị Gia Tăng (VAD)
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
              Kiến Tạo Hạ Tầng Số
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f37021] via-amber-400 to-rose-500">
              Bảo Mật Doanh Nghiệp
            </span>
          </h1>

          <p className="text-slate-300 text-base md:text-lg max-w-2xl leading-relaxed">
            UNITAS Việt Nam tự hào là đối tác phân phối chiến lược uy tác của hơn 20 hãng công nghệ toàn cầu. Chúng tôi cung cấp các gói tư vấn chuyên sâu, hạ tầng hệ thống tối ưu và giải pháp an ninh mạng chủ động chống ransomware cho khối tài chính, ngân hàng, chính phủ và doanh nghiệp.
          </p>

          <div className="mt-4 flex flex-wrap gap-4">
            <a
              href="#solutions"
              className="py-3.5 px-8 bg-[#f37021] hover:bg-[#d95d10] hover:shadow-[0_0_20px_rgba(243,112,33,0.5)] text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 rounded"
            >
              Hệ Sinh Thái Giải Pháp
            </a>
            <a
              href="#partner"
              className="py-3.5 px-8 border border-slate-700 hover:border-slate-500 hover:bg-white/5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 rounded"
            >
              Liên Hệ Tư Vấn
            </a>
          </div>

          {/* Stats Bar */}
          <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-slate-800">
            <div>
              <div className="text-4xl font-bold text-white">10+</div>
              <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mt-1.5">Năm Kinh Nghiệm</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">20+</div>
              <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mt-1.5">Hãng Toàn Cầu</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-white">100%</div>
              <div className="text-slate-400 text-xs uppercase font-bold tracking-wider mt-1.5">Dịch Vụ Cam Kết</div>
            </div>
          </div>
        </div>

        {/* Hero Image & Dashboard Widget */}
        <div className="lg:col-span-5 flex flex-col gap-6 relative z-10">
          <div className="w-full h-[320px] rounded overflow-hidden border border-slate-850 shadow-xl relative group">
            <img
              src={getImageUrl(cmsData?.heroImage, '/images/hero_developer.png')}
              alt="UNITAS Technology Services"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

          {/* Active Flow Status card (Premium White SaaS Dashboard style) */}
          <div className="bg-white border border-slate-200 rounded p-6 shadow-lg text-slate-700">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3 mb-4">
              <span className="text-xs font-mono font-bold tracking-widest text-slate-500">UNITAS_VAD_CORE_v2.5</span>
              <span className="text-xs font-mono font-bold text-emerald-600 py-0.5 px-2 bg-emerald-50 border border-emerald-200 rounded animate-pulse">ACTIVE</span>
            </div>
            <div className="flex flex-col gap-3 text-sm font-mono text-slate-650">
              <span className="text-[#f37021] uppercase text-xs font-bold font-sans">HỆ THỐNG GIÁM SÁT:</span>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-555 font-bold">✔</span>
                <span>Commvault Core (S3 Connected)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-555 font-bold">✔</span>
                <span>ExaGrid Landing Zone (RTL Lock Enabled)</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-emerald-555 font-bold">✔</span>
                <span>VergeOS HCI Stack (CPU Overhead 2%)</span>
              </div>
            </div>
            <div className="mt-5 pt-4 border-t border-slate-150 flex flex-wrap gap-2 justify-between items-center text-xs text-slate-500">
              <span><strong>ĐỀ XUẤT:</strong> Ảo hóa VergeIO (Tối ưu chi phí)</span>
              <span className="text-slate-400 font-mono">MST: 0314224339</span>
            </div>
          </div>
        </div>
      </section>

      {/* INFINITE PARTNERS LOGO MARQUEE */}
      <section className="overflow-hidden w-full relative z-10 py-8 bg-slate-955/60 border-y border-slate-800/80 backdrop-blur-md">
        <div className="animate-marquee-scroll flex gap-20 items-center">
          {/* Group 1 */}
          {partnersList.map((partner: any, idx: number) => (
            <div key={`p1-${idx}`} className="flex items-center gap-3">
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-8 w-auto object-contain max-w-[120px] opacity-80 hover:opacity-100 transition"
                />
              ) : (
                <span className="w-4 h-4 rounded-full bg-[#f37021] flex-shrink-0"></span>
              )}
              <span className="text-2xl font-black text-slate-350 tracking-wider uppercase whitespace-nowrap">{partner.name}</span>
            </div>
          ))}

          {/* Group 2 (Duplicate for seamless loop) */}
          {partnersList.map((partner: any, idx: number) => (
            <div key={`p2-${idx}`} className="flex items-center gap-3">
              {partner.logo ? (
                <img
                  src={partner.logo}
                  alt={partner.name}
                  className="h-8 w-auto object-contain max-w-[120px] opacity-80 hover:opacity-100 transition"
                />
              ) : (
                <span className="w-4 h-4 rounded-full bg-[#f37021] flex-shrink-0"></span>
              )}
              <span className="text-2xl font-black text-slate-350 tracking-wider uppercase whitespace-nowrap">{partner.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SERVICES LIST SECTION (Dark section background with PREMIUM WHITE CARDS & DARK TEXT) */}
      <section id="solutions" className="py-24 px-6 md:px-12 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-3xl mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#f37021] font-mono block">
              GIẢI PHÁP
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 text-white leading-tight">
              Các giải pháp của chúng tôi
            </h2>
            <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed font-sans">
              Unitas là nhà phân phối ủy quyền của các hãng công nghệ lớn của thế giới: Commvault, ExaGrid, DDN, Tintri, Nexsan, Kela, Ultra Red, Sling, Safous, F-Secure, MinIO, ThreatDown, Quokka, Cyabra,...
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex border-b border-slate-800 mb-12 flex-wrap gap-4 font-sans">
            <button
              onClick={() => setActiveTab('resilience')}
              className={`pb-4 px-6 font-bold text-base transition-all duration-300 border-b-2 uppercase tracking-wider ${activeTab === 'resilience' ? 'border-[#f37021] text-[#f37021] shadow-[0_4px_12px_rgba(243,112,33,0.15)]' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              Data Resilience & Protection
            </button>
            <button
              onClick={() => setActiveTab('cloud')}
              className={`pb-4 px-6 font-bold text-base transition-all duration-300 border-b-2 uppercase tracking-wider ${activeTab === 'cloud' ? 'border-[#f37021] text-[#f37021] shadow-[0_4px_12px_rgba(243,112,33,0.15)]' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              Hạ Tầng DC & Cloud
            </button>
            <button
              onClick={() => setActiveTab('security')}
              className={`pb-4 px-6 font-bold text-base transition-all duration-300 border-b-2 uppercase tracking-wider ${activeTab === 'security' ? 'border-[#f37021] text-[#f37021] shadow-[0_4px_12px_rgba(243,112,33,0.15)]' : 'border-transparent text-slate-400 hover:text-slate-200'}`}
            >
              Bảo Mật & An Toàn Thông Tin
            </button>
          </div>

          {/* Grid of Solutions (PREMIUM WHITE CARDS, DARK TEXT) */}
          <div className="grid md:grid-cols-3 gap-8">

            {activeTab === 'resilience' && (
              <>
                {/* Sol 1 */}
                <div className="border border-slate-200 border-t-2 border-t-[#f37021] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service1_icon ? (
                      <img src={getImageUrl(cmsData.service1_icon, '')} alt="Commvault Cloud Unity" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#f37021]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">Commvault Cloud Unity</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Hệ thống quản trị, bảo vệ dữ liệu đám mây lai thống nhất trên 1 bảng điều khiển tập trung chống mã độc.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 2 */}
                <div className="border border-slate-200 border-t-2 border-t-[#f37021] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service2_icon ? (
                      <img src={getImageUrl(cmsData.service2_icon, '')} alt="ExaGrid RTL Protection" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#f37021]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">ExaGrid RTL Protection</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Retention Time-Lock (RTL) kết hợp tính bất biến và độ trễ xóa dữ liệu cô lập hoàn toàn bản sao khỏi hacker.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 3 */}
                <div className="border border-slate-200 border-t-2 border-t-[#f37021] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service3_icon ? (
                      <img src={getImageUrl(cmsData.service3_icon, '')} alt="Tích Hợp Không Khí Cách Ly" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#f37021]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">Tích Hợp Không Khí Cách Ly</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Thiết lập mạng lưới Air-Gap giữa hệ thống hoạt động và các vùng lưu trữ dự phòng tối mật, chống Ransomware.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>
              </>
            )}

            {activeTab === 'cloud' && (
              <>
                {/* Sol 4 */}
                <div className="border border-slate-200 border-t-2 border-t-[#06b6d4] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service4_icon ? (
                      <img src={getImageUrl(cmsData.service4_icon, '')} alt="Ảo hóa Verge.IO HCI" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#06b6d4]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">Ảo hóa Verge.IO HCI</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Giải pháp thay thế VMware ESXi toàn diện, gộp Hypervisor, Storage, Network chạy Bare-metal giảm 40-50% chi phí.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-cyan-600 hover:text-cyan-800 hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 5 */}
                <div className="border border-slate-200 border-t-2 border-t-[#06b6d4] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service5_icon ? (
                      <img src={getImageUrl(cmsData.service5_icon, '')} alt="VMware Tanzu & Hybrid" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#06b6d4]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">VMware Tanzu & Hybrid</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Hạ tầng quản lý container Kubernetes chuyên sâu dành cho các khối tài chính ngân hàng phát triển nhanh.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-cyan-600 hover:text-cyan-800 hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 6 */}
                <div className="border border-slate-200 border-t-2 border-t-[#06b6d4] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service6_icon ? (
                      <img src={getImageUrl(cmsData.service6_icon, '')} alt="Đào Tạo Robusta DC" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#06b6d4]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2">Đào Tạo Robusta DC</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5">
                      Đồng hành cùng đối tác thành viên Robusta Technology để chuyển giao, đào tạo chứng chỉ hạ tầng cloud.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-cyan-600 hover:text-cyan-800 hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>
              </>
            )}

            {activeTab === 'security' && (
              <>
                {/* Sol 7 */}
                <div className="border border-slate-200 border-t-2 border-t-[#8b5cf6] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service7_icon ? (
                      <img src={getImageUrl(cmsData.service7_icon, '')} alt="Phòng Thủ Ransomware" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#8b5cf6]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2 font-sans">Phòng Thủ Ransomware</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5 font-sans">
                      Phát hiện và cảnh báo sớm các hành vi mã hóa bất thường của tệp tin, cô lập luồng xâm nhập chủ động.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 8 */}
                <div className="border border-slate-200 border-t-2 border-t-[#8b5cf6] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service8_icon ? (
                      <img src={getImageUrl(cmsData.service8_icon, '')} alt="Đánh Giá An Ninh ATTT" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#8b5cf6]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2 font-sans">Đánh Giá An Ninh ATTT</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5 font-sans">
                      Dò tìm lỗ hổng phần mềm, rà soát cấu hình sai lệch trong hệ thống máy chủ ngân hàng, tài chính, doanh nghiệp.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>

                {/* Sol 9 */}
                <div className="border border-slate-200 border-t-2 border-t-[#8b5cf6] bg-white rounded-xl p-8 hover:shadow-xl hover:scale-[1.02] transition-all duration-350 flex flex-col justify-between min-h-[300px] h-auto font-sans text-slate-800">
                  <div>
                    {cmsData && cmsData.service9_icon ? (
                      <img src={getImageUrl(cmsData.service9_icon, '')} alt="Bảo mật Email & Gateway" className="w-14 h-14 object-contain" />
                    ) : (
                      <div className="w-14 h-14 rounded-lg border border-slate-200 bg-slate-50 flex items-center justify-center text-[#8b5cf6]">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    <h3 className="font-bold text-xl text-slate-900 mt-5 mb-2 font-sans">Bảo mật Email & Gateway</h3>
                    <p className="text-slate-600 text-base leading-relaxed mt-1.5 font-sans">
                      Ngăn chặn mã độc phát tán qua email, lọc spam và spear-phishing thông minh tự động.
                    </p>
                  </div>
                  <button onClick={() => setIsLeadModalOpen(true)} className="text-sm font-bold text-left text-[#f37021] hover:text-[#d95d10] hover:scale-105 transition-all duration-205 flex items-center gap-1 mt-4 font-mono uppercase tracking-wider">
                    Đăng Ký PoC <span>→</span>
                  </button>
                </div>
              </>
            )}

          </div>
        </div>
      </section>

      {/* MID-PAGE CTA BANNER SECTION (WHITE CARD BACKGROUND, DARK SLATE TEXT, PREVENT BLURRY TEXT) */}
      <section className="px-6 md:px-12 max-w-7xl mx-auto py-10 relative z-10">
        <div className="relative rounded-2xl bg-white border border-slate-200 overflow-hidden py-24 px-8 text-center shadow-xl flex flex-col items-center justify-center transition-all duration-300">
          <span className="text-sm font-mono font-bold tracking-wider text-[#f37021] uppercase mb-4">
            • LIÊN HỆ ĐỒNG HÀNH
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight max-w-3xl leading-tight mb-8">
            Trở Thành Đối Tác Chia Sẻ Thành Công Cùng UNITAS VIETNAM
          </h2>
          <p className="text-slate-600 text-base md:text-lg max-w-2xl mb-8 leading-relaxed font-sans font-medium">
            Chúng tôi luôn chào đón các đơn vị Tích hợp Hệ thống (SI), nhà cung ứng dịch vụ (MSPs/MSSPs) và các doanh nghiệp gửi yêu cầu tư vấn thử nghiệm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={() => setIsLeadModalOpen(true)}
              className="py-4 px-8 bg-[#f37021] hover:bg-[#d95d10] hover:shadow-[0_0_25px_rgba(243,112,33,0.3)] font-bold uppercase tracking-wider text-white transition-all duration-300 text-sm rounded shadow"
            >
              Yêu Cầu Hợp Tác
            </button>
            <a
              href="#partner"
              className="py-4 px-8 border border-slate-300 hover:border-slate-500 text-slate-700 font-bold uppercase tracking-wider transition-all duration-300 text-sm rounded"
            >
              Nhận Demo & Tư Vấn
            </a>
          </div>
        </div>
      </section>

      {/* PROCESS SECTION (WHITE CARDS, ORANGE BADGES) */}
      <section id="about" className="py-24 px-6 md:px-12 border-t border-slate-800/60 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Header Row */}
          <div className="mb-16">
            <span className="text-sm font-bold uppercase tracking-widest text-[#f37021] font-mono block">
              VỀ UNITAS VIỆT NAM
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mt-3 text-white leading-tight">
              Ban Điều Hành & Sứ Mệnh Chèo Lái
            </h2>
            <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed max-w-5xl font-sans">
              Công ty TNHH Công nghệ và Thương mại UNITAS Việt Nam được sáng lập bởi tập hợp những chuyên gia hàng đầu về tích hợp hệ thống, bảo mật và lưu trữ. Chúng tôi kết hợp năng lực kỹ thuật xuất sắc để cung cấp những giải pháp thiết yếu nhất cho khách hàng.
            </p>
          </div>

          {/* Founders Grid (WHITE CARDS, ORANGE BADGES WITH WHITE TEXT) */}
          <div className="grid md:grid-cols-3 gap-8">

            {/* Founder 1 */}
            <div className="border border-slate-200 border-t-2 border-t-cyan-500 bg-white rounded-xl p-8 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[380px] h-auto font-sans text-slate-800">
              <div>
                <div className="flex justify-between items-start">
                  {cmsData && cmsData.founder1_image ? (
                    <img
                      src={getImageUrl(cmsData.founder1_image, '')}
                      alt="Mr. Tạ Ngọc Thuần"
                      className="w-16 h-16 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-800 text-xl">
                      ST
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-bold text-white bg-[#f37021] px-2 py-0.5 rounded">PRESIDENT</span>
                </div>
                <h3 className="font-bold text-2xl text-slate-900 mt-6 leading-tight font-sans">Mr. Tạ Ngọc Thuần</h3>
                <span className="text-xs uppercase font-bold text-[#f37021] tracking-wider font-mono block mt-1">Co-Founder, President and CEO</span>
                <span className="text-slate-450 text-xs block font-semibold italic">aka &quot;Steven&quot;</span>

                <p className="text-slate-600 text-base leading-relaxed mt-4 font-sans">
                  Đảm nhiệm về tổ chức và chiến lược kinh doanh toàn diện của công ty, đồng thời dẫn dắt trực tiếp trong việc thiết lập quan hệ với các phân khúc khách hàng trọng điểm.
                </p>
              </div>
            </div>

            {/* Founder 2 */}
            <div className="border border-slate-200 border-t-2 border-t-[#f37021] bg-white rounded-xl p-8 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[380px] h-auto font-sans text-slate-800">
              <div>
                <div className="flex justify-between items-start">
                  {cmsData && cmsData.founder2_image ? (
                    <img
                      src={getImageUrl(cmsData.founder2_image, '')}
                      alt="Mr. Hồ Thanh Sơn"
                      className="w-16 h-16 rounded-full object-cover border border-slate-200"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-800 text-xl">
                      SU
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-bold text-white bg-[#f37021] px-2 py-0.5 rounded">PARTNERS</span>
                </div>
                <h3 className="font-bold text-2xl text-slate-900 mt-6 leading-tight font-sans">Mr. Hồ Thanh Sơn</h3>
                <span className="text-xs uppercase font-bold text-[#f37021] tracking-wider font-mono block mt-1">Co-Founder & Vice President</span>
                <span className="text-slate-450 text-xs block font-semibold italic">aka &quot;Sonny Unitas&quot;</span>

                <p className="text-slate-600 text-base leading-relaxed mt-4 font-sans">
                  Hoạch định các chiến lược phát triển thị trường, xúc tiến hợp tác với các hãng công nghệ quốc tế, và mạng lưới đối tác Reseller/SI/MSP/MSSP trên khắp cả nước.
                </p>
              </div>
            </div>

            {/* Founder 3 */}
            <div className="border border-slate-200 border-t-2 border-t-[#8b5cf6] bg-white rounded-xl p-8 hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 flex flex-col justify-between min-h-[380px] h-auto font-sans text-slate-800">
              <div>
                <div className="flex justify-between items-start">
                  {cmsData && cmsData.founder3_image ? (
                    <img
                      src={getImageUrl(cmsData.founder3_image, '')}
                      alt="Mr. Lê Ngọc Sơn"
                      className="w-16 h-16 rounded-full object-cover border-2 border-white/20"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-800 text-xl">
                      SL
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-bold text-white bg-[#f37021] px-2 py-0.5 rounded">ARCHITECT</span>
                </div>
                <h3 className="font-bold text-2xl text-slate-900 mt-6 leading-tight font-sans">Mr. Lê Ngọc Sơn</h3>
                <span className="text-xs uppercase font-bold text-[#f37021] tracking-wider font-mono block mt-1">Co-Founder & Vice President</span>
                <span className="text-slate-450 text-xs block font-semibold italic">aka &quot;Son Le&quot;</span>

                <p className="text-slate-600 text-base leading-relaxed mt-4 font-sans">
                  Kiến trúc sư trưởng dẫn dắt đội ngũ kỹ thuật trình độ cao, tập trung vào thẩm định giải pháp, thiết kế dịch vụ (triển khai, đào tạo song hành cùng Robusta).
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CORE SOLUTIONS DETAIL & TESTIMONIALS (WHITE HIGHLIGHT CARDS, ORANGE BADGES) */}
      <section className="relative py-24 px-6 md:px-12 border-t border-slate-800/60">

        {/* Subtle background glow for this section too */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute bottom-10 left-10 w-[300px] h-[300px] rounded-full bg-gradient-to-tr from-[#f37021]/5 to-indigo-600/5 blur-[80px]"></div>
        </div>

        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 flex flex-col gap-8">
            <div>
              <span className="text-sm font-mono font-bold tracking-wider text-[#f37021] uppercase">
                Pillar 01 // Kinh Nghiệm Cốt Lõi 10 Năm
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight mt-4 leading-tight">
                Data Protection & Cyber Resilience
              </h2>
              <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed max-w-2xl font-sans">
                Đây là nhóm giải pháp tạo nên xương sống thương hiệu của UNITAS Việt Nam trong suốt hành trình 10 năm hoạt động. Chúng tôi phân phối và tư vấn chuyên sâu sự kết hợp giữa <strong>Commvault</strong> và <strong>ExaGrid</strong> để tạo ra giải pháp phòng thủ vững chắc nhất thị trường.
              </p>
              <div className="flex flex-col gap-2.5 mt-5 text-sm font-mono text-cyan-400 font-bold">

              </div>
            </div>

            {/* Testimonials Slider Replaced as Vendor Highlights (White panel, ORANGE BADGES) */}
            <div className="relative min-h-[260px] z-10">
              {activeTestimonial === 0 ? (
                <div className="bg-white text-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 flex flex-col justify-between min-h-[240px] h-auto animate-fadeIn font-sans">
                  <div>
                    <span className="text-xs font-mono font-bold bg-[#f37021] px-2.5 py-1 text-white rounded">LEADER</span>
                    <h4 className="font-bold text-lg md:text-xl text-slate-900 mt-3 font-sans">Hãng Phân Phối: COMMVAULT</h4>
                    <p className="text-slate-600 text-base leading-relaxed mt-4 font-sans">
                      Cung cấp hệ thống quản lý, bảo vệ và phục hồi dữ liệu đám mây lai (Hybrid Cloud Resilience) thống nhất. Commvault tích hợp đầy đủ các giải pháp lưu trữ, phân loại và dập tắt ransomware trên cả Cloud, SaaS lẫn On-premise.
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 mt-5 pt-3 border-t border-slate-100">
                    <span>Điểm sáng: Commvault Cloud Unity</span>
                    <a href="https://www.commvault.com" target="_blank" rel="noopener noreferrer" className="text-[#f37021] font-bold hover:underline">Trang chủ Commvault →</a>
                  </div>
                </div>
              ) : (
                <div className="bg-white text-slate-800 rounded-xl p-8 shadow-lg border border-slate-200 flex flex-col justify-between min-h-[240px] h-auto animate-fadeIn font-sans">
                  <div>
                    <span className="text-xs font-mono font-bold bg-[#f37021] px-2.5 py-1 text-white rounded">SPECIALIST</span>
                    <h4 className="font-bold text-lg md:text-xl text-slate-900 mt-3 font-sans">Hãng Phân Phối: EXAGRID</h4>
                    <p className="text-slate-600 text-base leading-relaxed mt-4 font-sans">
                      Thiết bị lưu trữ sao lưu phân tầng (Tiered Backup Storage) có kiến trúc Scale-Out đột phá, trang bị Vùng hạ cánh (Landing Zone) siêu tốc cho phép ghi chép, phục hồi dữ liệu tức thời và chạy trực tiếp máy ảo mà không tốn tài nguyên giải nén.
                    </p>
                  </div>
                  <div className="flex justify-between items-center text-xs text-slate-400 mt-5 pt-3 border-t border-slate-100">
                    <span>Chống Ransomware: Retention Time-Lock (RTL)</span>
                    <a href="https://www.exagrid.com" target="_blank" rel="noopener noreferrer" className="text-[#f37021] font-bold hover:underline">Trang chủ ExaGrid →</a>
                  </div>
                </div>
              )}

              {/* Slider Dots */}
              <div className="flex gap-2.5 mt-5">
                <button
                  onClick={() => setActiveTestimonial(0)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${activeTestimonial === 0 ? 'bg-[#f37021] w-7' : 'bg-slate-600'}`}
                ></button>
                <button
                  onClick={() => setActiveTestimonial(1)}
                  className={`w-3 h-3 rounded-full transition-all duration-200 ${activeTestimonial === 1 ? 'bg-[#f37021] w-7' : 'bg-slate-600'}`}
                ></button>
              </div>
            </div>
          </div>

          {/* Testimonials Right Image */}
          <div className="lg:col-span-5 relative w-full h-[360px] md:h-[420px] rounded-xl overflow-hidden border border-slate-850 shadow-lg z-10 group">
            <img
              src={getImageUrl(cmsData?.testimonialsImage, '/images/business_professionals.png')}
              alt="UNITAS Enterprise Team"
              className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
            />
          </div>

        </div>
      </section>

      {/* RECOVERY FLOW SECTION & FAQ (White Accordion Items, dark text description) */}
      <section className="py-24 px-6 md:px-12 border-t border-slate-800/60 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">

          {/* Left Column */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-start justify-between">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-[#06b6d4] font-mono block">

              </span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mt-4 text-white leading-tight">
                Mô phỏng Chuỗi Phục Hồi An Toàn (Cleanroom Cyber Recovery Flow)
              </h2>
              <p className="text-slate-300 text-base md:text-lg mt-4 leading-relaxed font-sans">
                Chọn từng bước bên phải để theo dõi cách Commvault và ExaGrid phối hợp chặn đứng Ransomware, giúp khôi phục máy ảo nhanh nhất thị trường.
              </p>
            </div>

            {/* Interactive Search Tool (Clean White card) */}
            <div className="w-full bg-white border border-slate-200 rounded-xl p-6 mt-4 shadow-sm">
              <span className="text-xs font-mono font-bold tracking-wider text-slate-500 block mb-2 uppercase">
                Tra cứu nhanh Hãng công nghệ phân phối:
              </span>
              <input
                type="text"
                placeholder="Nhập tên hãng..."
                value={brandSearch}
                onChange={(e) => setBrandSearch(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg py-2.5 px-4 text-sm text-slate-800 focus:outline-none focus:border-[#f37021] focus:bg-white transition placeholder-slate-400 font-sans"
              />
              {brandSearch.trim() && (
                <div className="mt-3 bg-white border border-slate-200 rounded-lg max-h-36 overflow-y-auto p-3 text-sm flex flex-col gap-2 shadow-inner text-slate-800">
                  {searchResults.length > 0 ? searchResults.map((b, idx) => (
                    <div key={idx} className="flex justify-between items-center py-1.5 px-2 hover:bg-slate-55 rounded">
                      <strong className="text-slate-800">{b.name}</strong>
                      <span className="text-xs text-slate-500 font-mono">{b.segment}</span>
                    </div>
                  )) : (
                    <span className="text-slate-400 italic text-xs p-1 text-center">Không tìm thấy phân khúc hãng này.</span>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right Column Accordion (WHITE ACCORDIONS, DARK SLATE TEXT DESCRIPTION) */}
          <div className="lg:col-span-7 flex flex-col gap-5 w-full justify-center">

            {/* Step 1 */}
            <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${openStep === 1 ? 'border-orange-500 bg-cyan-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
              <button
                onClick={() => setOpenStep(1)}
                className="w-full text-left py-5 px-6 font-bold flex justify-between items-center transition hover:bg-slate-50 text-base"
              >
                <span className={openStep === 1 ? 'text-[#f37021]' : 'text-slate-800'}>Bước 1: Quét Sạch & Backup (Commvault)</span>
                <span className="text-xs text-[#f37021] font-bold uppercase tracking-wider font-mono">Chi tiết</span>
              </button>
              {openStep === 1 && (
                <div className="py-5 px-6 border-t border-slate-150 text-sm text-slate-700 leading-relaxed font-sans bg-white">
                  Commvault tự động thực hiện quét rà dữ liệu độc hại, mã hóa an toàn và đóng gói dữ liệu backup. Hệ thống thông minh của Commvault phân loại dữ liệu sạch và gửi trực tiếp luồng dữ liệu thô sang thiết bị lưu trữ ExaGrid mà không làm hụt hệ năng hệ thống chính.
                </div>
              )}
            </div>

            {/* Step 2 */}
            <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${openStep === 2 ? 'border-orange-500 bg-cyan-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
              <button
                onClick={() => setOpenStep(2)}
                className="w-full text-left py-5 px-6 font-bold flex justify-between items-center transition hover:bg-slate-50 text-base"
              >
                <span className={openStep === 2 ? 'text-[#f37021]' : 'text-slate-800'}>Bước 2: Landing Zone Siêu Tốc (ExaGrid)</span>
                <span className="text-xs text-[#f37021] font-bold uppercase tracking-wider font-mono">Chi tiết</span>
              </button>
              {openStep === 2 && (
                <div className="py-5 px-6 border-t border-slate-150 text-sm text-slate-700 leading-relaxed font-sans bg-white">
                  ExaGrid tiếp nhận luồng dữ liệu backup thô của Commvault và ghi trực tiếp lên phân tầng Landing Zone tốc độ cao. Dữ liệu tại đây sẵn sàng để khôi phục máy ảo lập tức mà không tốn công sức giải nén (hydration).
                </div>
              )}
            </div>

            {/* Step 3 */}
            <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${openStep === 3 ? 'border-orange-500 bg-cyan-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
              <button
                onClick={() => setOpenStep(3)}
                className="w-full text-left py-5 px-6 font-bold flex justify-between items-center transition hover:bg-slate-50 text-base"
              >
                <span className={openStep === 3 ? 'text-[#f37021]' : 'text-slate-800'}>Bước 3: Khóa Bất Biến Retention Lock (ExaGrid RTL)</span>
                <span className="text-xs text-[#f37021] font-bold uppercase tracking-wider font-mono">Chi tiết</span>
              </button>
              {openStep === 3 && (
                <div className="py-5 px-6 border-t border-slate-150 text-sm text-slate-700 leading-relaxed font-sans bg-white">
                  Ngay sau khi ghi nhận, dữ liệu được đồng bộ đồng thời sang Repository Tier không hướng mạng và khóa lại. Khóa Retention Time-Lock (RTL) thiết lập trì hoãn xóa dữ liệu, ngay cả khi hacker có được quyền admin cao nhất cũng không thể hủy bản backup cho đến khi thời hạn kết thúc.
                </div>
              )}
            </div>

            {/* Step 4 */}
            <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${openStep === 4 ? 'border-orange-500 bg-cyan-50 shadow-sm' : 'border-slate-200 bg-white'}`}>
              <button
                onClick={() => setOpenStep(4)}
                className="w-full text-left py-5 px-6 font-bold flex justify-between items-center transition hover:bg-slate-50 text-base"
              >
                <span className={openStep === 4 ? 'text-[#f37021]' : 'text-slate-800'}>Bước 4: Phòng Sạch Cleanroom Recovery (Commvault)</span>
                <span className="text-xs text-[#f37021] font-bold uppercase tracking-wider font-mono">Chi tiết</span>
              </button>
              {openStep === 4 && (
                <div className="py-5 px-6 border-t border-slate-150 text-sm text-slate-700 leading-relaxed font-sans bg-white">
                  Khi hạ tầng chính bị tấn công khóa mã, Commvault tự động thiết lập hạ tầng ảo hóa & phòng sạch cách ly (Cleanroom) sạch sẽ trên cloud, khôi phục máy ảo từ ExaGrid để đảm bảo hoạt động nghiệp vụ hoạt động tức thời mà không bị lây lan lại virus.
                </div>
              )}
            </div>

          </div>

        </div>
      </section>

      {/* CONTACT FORM SECTION (DARK BODY BG, PREMIUM WHITE FORM CONTAINER, DARK TEXT INPUTS) */}
      <section id="partner" className="px-6 md:px-12 max-w-7xl mx-auto py-10 relative z-10">
        <div className="bg-slate-800/70 rounded-2xl p-8 md:p-12 text-white flex flex-col lg:flex-row gap-12 shadow-xl border border-slate-700/80 backdrop-blur-md">

          <div className="flex-1 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold tracking-wider text-[#f37021] uppercase block mb-3">
                • LIÊN HỆ ĐỒNG HÀNH
              </span>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
                Gửi Yêu Cầu Cho UNITAS
              </h2>
              <p className="text-slate-300 text-base md:text-lg max-w-xl leading-relaxed">
                Với hai điểm hoạt động chủ chốt tại hai đầu Nam - Bắc, UNITAS Việt Nam đảm bảo khả năng cung ứng hỗ trợ kỹ thuật tại chỗ thần tốc 24/7 và hỗ trợ kiểm thử trực tiếp (Proof of Concept - PoC) mượt mà nhất cho khách hàng.
              </p>
            </div>

            <div className="relative w-full h-52 rounded-xl overflow-hidden mt-6 lg:mt-0 flex-shrink-0 border border-slate-800 shadow-md">
              <img
                src={getImageUrl(cmsData?.contactImage, '/images/it_specialist.png')}
                alt="IT Specialist"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Form container in Premium White Card, Dark Text Labels & Inputs */}
          <div className="bg-white text-slate-800 rounded-2xl p-8 w-full lg:max-w-md border border-slate-200 shadow-xl font-sans">
            {isLeadCaptured ? (
              <div className="bg-green-50 border border-green-200 text-green-700 p-8 rounded-xl text-center flex flex-col items-center justify-center gap-3 h-80 animate-fadeIn">
                <span className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-2xl">✓</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Gửi Yêu Cầu Thành Công</h4>
                  <p className="text-sm text-slate-500 mt-1">UNITAS Việt Nam sẽ liên hệ phản hồi bạn sớm nhất.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Họ và Tên</label>
                  <input
                    type="text"
                    required
                    placeholder="Nhập họ và tên..."
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#f37021] focus:bg-white transition"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Tên Đơn Vị / Doanh Nghiệp</label>
                  <input
                    type="text"
                    required
                    placeholder="Tên doanh nghiệp..."
                    value={leadForm.company}
                    onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                    className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-855 placeholder-slate-400 focus:outline-none focus:border-[#f37021] focus:bg-white transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Địa Chỉ Email</label>
                    <input
                      type="email"
                      required
                      placeholder="email@company.com"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                      className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#f37021] focus:bg-white transition"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Số Điện Thoại</label>
                    <input
                      type="tel"
                      required
                      placeholder="09..."
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#f37021] focus:bg-white transition"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Phân Hệ Quan Tâm</label>
                  <select
                    value={leadForm.category}
                    onChange={(e) => setLeadForm({ ...leadForm, category: e.target.value })}
                    className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-850 focus:outline-none focus:border-[#f37021] focus:bg-white transition font-sans"
                  >
                    <option>Data Resilience & Cyber Recovery (Commvault / ExaGrid)</option>
                    <option>Hạ Tầng DC & Cloud (VergeOS)</option>
                    <option>Bảo Mật & An Toàn Thông Tin</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs text-slate-500 font-bold uppercase tracking-wider font-mono">Lời nhắn / Yêu cầu chi tiết</label>
                  <textarea
                    rows={2}
                    placeholder="Nêu rõ nhu cầu, ví dụ: 'Yêu cầu tư vấn VergeOS thay thế VMware cho 12 Node máy chủ'..."
                    value={leadForm.message}
                    onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                    className="bg-slate-50 border border-slate-250 rounded-lg py-2.5 px-4 text-sm text-slate-850 placeholder-slate-400 focus:outline-none focus:border-[#f37021] focus:bg-white transition resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-1 py-3.5 bg-[#f37021] hover:bg-[#d95d10] hover:shadow-[0_0_20px_rgba(243,112,33,0.5)] text-white font-bold transition-all duration-300 rounded text-sm uppercase tracking-wider font-mono shadow-md"
                >
                  Gửi Yêu Cầu Hợp Tác
                </button>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer id="footer" className="bg-[#040912] border-t border-slate-800/80 pt-24 pb-12 px-6 md:px-12 text-slate-400 text-sm relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-5 gap-10 mb-16">

          {/* Logo & Info */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="flex items-center gap-3">
              {cmsData && cmsData.logo ? (
                <img
                  src={getImageUrl(cmsData.logo, '')}
                  alt="UNITAS Logo"
                  className="h-10 w-auto object-contain"
                />
              ) : (
                <div className="w-10 h-10 rounded bg-[#f37021] flex items-center justify-center font-bold text-white text-base">U</div>
              )}
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-wider uppercase text-white font-sans leading-none">UNITAS VIỆT NAM</span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-widest uppercase mt-0.5 leading-none">MST: 0314224339 | EST. 2017</span>
              </div>
            </div>

            <div className="flex flex-col gap-3 text-slate-500 leading-relaxed text-sm font-sans mt-2">
              <p>
                <strong>Trụ Sở Chính (TP. Hồ Chí Minh):</strong><br />
                97-99-101 Nguyễn Công Trứ, Phường Nguyễn Thái Bình, Quận 1, TP. Hồ Chí Minh.
              </p>
              <p>
                <strong>Văn Phòng Chi Nhánh (Hà Nội):</strong><br />
                Tầng 5, Số 17, Ngõ 167 Tây Sơn, Phường Kim Liên, Quận Đống Đa, TP. Hà Nội.
              </p>
              <p className="mt-1">
                Website: <a href="https://unitas.vn" className="text-cyan-400 hover:underline">unitas.vn</a> | Hotline: <strong>0939 586 168</strong>
              </p>
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="flex flex-col gap-4 font-semibold text-sm font-sans">
            <span className="font-extrabold text-white text-sm uppercase tracking-wider mb-1">UNITAS VIETNAM</span>
            <a href="#about" className="hover:text-white transition">Về Chúng Tôi</a>
            <a href="#" className="hover:text-white transition">Hồ sơ năng lực (Profile)</a>
            <a href="#" className="hover:text-white transition">Chính sách Bảo mật</a>
            <a href="#" className="hover:text-white transition">Điều khoản phân phối</a>
          </div>

          {/* Links Column 2 */}
          <div className="flex flex-col gap-4 font-semibold text-sm font-sans">
            <span className="font-extrabold text-white text-sm uppercase tracking-wider mb-1">Giải Pháp</span>
            <a href="#solutions" className="hover:text-white transition">Data Protection & Resilience</a>
            <a href="#solutions" className="hover:text-white transition">Hạ Tầng Cloud & HCI</a>
            <a href="#solutions" className="hover:text-white transition">Bảo Mật An Ninh ATTT</a>
            <a href="https://robusta.vn" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">Robusta DC Training</a>
          </div>

          {/* Subscribe Box */}
          <div className="flex flex-col gap-4 lg:col-span-1 text-sm font-sans">
            <span className="font-extrabold text-white text-sm uppercase tracking-wider mb-1">Đăng Ký Bản Tin</span>
            <p className="text-slate-500 leading-relaxed font-sans text-sm">
              Nhận thông tin cập nhật công nghệ và cảnh báo bảo mật mới nhất từ UNITAS.
            </p>
            {isSubscribed ? (
              <span className="text-sm text-green-400 font-bold mt-1">✓ Đăng ký thành công!</span>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5 mt-1">
                <input
                  type="email"
                  required
                  placeholder="Email Doanh Nghiệp"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-slate-900 border border-slate-800 rounded py-2.5 px-4 focus:outline-none focus:border-[#f37021] text-sm text-white"
                />
                <button
                  type="submit"
                  className="bg-[#f37021] hover:bg-[#d95d10] font-bold transition duration-200 rounded py-2.5 text-white font-sans text-sm uppercase"
                >
                  Đăng Ký
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-slate-800/60 pt-8 text-center text-slate-600 text-xs">
          © 2026 UNITAS Việt Nam Technology and Trade Co., Ltd. Tất cả quyền được bảo lưu.
        </div>
      </footer>

      {/* FLOATING AI CHATBOT IN TRIGGER BUTTON */}
      <div
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-[#f37021] border border-orange-400/20 flex items-center justify-center cursor-pointer shadow-lg hover:scale-110 active:scale-95 transition z-40"
      >
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      </div>

      {/* CHATBOT MAIN DIALOG BOX */}
      {isChatOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 h-[420px] rounded border border-slate-800 bg-[#070e1b]/95 backdrop-blur-xl shadow-2xl p-5 flex flex-col justify-between z-50 text-sm animate-fadeIn">
          {/* Header */}
          <div className="flex justify-between items-center border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse"></span>
              <span className="font-bold text-slate-200">Trợ Lý AI UNITAS</span>
            </div>
            <button
              onClick={() => setIsChatOpen(false)}
              className="text-slate-500 hover:text-white"
            >
              ✕ Đóng
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto py-3.5 flex flex-col gap-3 scrollbar-thin">
            {chatMessages.map((msg, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded p-3 leading-relaxed ${msg.sender === 'user' ? 'bg-[#f37021]/10 text-orange-300 self-end border border-orange-500/20' : 'bg-slate-900 text-slate-300 self-start border border-white/5'}`}
              >
                <div>{msg.text}</div>
              </div>
            ))}
          </div>

          {/* Input field */}
          <form onSubmit={handleSendMessage} className="flex gap-2 border-t border-slate-850 pt-3">
            <input
              type="text"
              placeholder="Nhập câu hỏi tại đây..."
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-800 rounded py-2 px-3 focus:outline-none focus:border-[#f37021] text-white text-sm"
            />
            <button
              type="submit"
              className="bg-[#f37021] hover:bg-[#d95d10] text-white font-bold py-2 px-4 rounded transition text-xs"
            >
              Gửi
            </button>
          </form>
        </div>
      )}

      {/* LEAD CAPTURE POPUP MODAL */}
      {isLeadModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-955 text-white w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl p-8 relative border border-slate-800 animate-slideUp">

            {/* Close Button */}
            <button
              onClick={() => setIsLeadModalOpen(false)}
              className="absolute top-4 right-4 text-slate-500 hover:text-white text-xl font-bold"
            >
              ✕
            </button>

            <h3 className="font-bold text-3xl text-white mb-2">Đăng Ký Tư Vấn</h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-sans">
              Điền thông tin bên dưới để kết nối với kiến trúc sư giải pháp của UNITAS Việt Nam.
            </p>

            {isLeadCaptured ? (
              <div className="bg-green-500/10 border border-green-500/30 text-green-400 p-8 rounded-xl text-center flex flex-col items-center justify-center gap-3">
                <span className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-2xl">✓</span>
                <div>
                  <h4 className="font-bold text-white text-base">Gửi Thông Tin Thành Công</h4>
                  <p className="text-sm text-slate-400 mt-1">Đội ngũ kỹ thuật của chúng tôi sẽ liên hệ bạn sớm nhất.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Họ và Tên</label>
                  <input
                    type="text"
                    required
                    placeholder="Nhập họ và tên..."
                    value={leadForm.name}
                    onChange={(e) => setLeadForm({ ...leadForm, name: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] focus:bg-slate-955 transition"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Doanh Nghiệp / Đơn Vị</label>
                  <input
                    type="text"
                    required
                    placeholder="Nhập tên đơn vị..."
                    value={leadForm.company}
                    onChange={(e) => setLeadForm({ ...leadForm, company: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] focus:bg-slate-955 transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Địa Chỉ Email</label>
                    <input
                      type="email"
                      required
                      placeholder="email@domain.com"
                      value={leadForm.email}
                      onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                      className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] focus:bg-slate-955 transition"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Số Điện Thoại</label>
                    <input
                      type="tel"
                      required
                      placeholder="Số điện thoại..."
                      value={leadForm.phone}
                      onChange={(e) => setLeadForm({ ...leadForm, phone: e.target.value })}
                      className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] focus:bg-slate-955 transition"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Phân Hệ Quan Tâm</label>
                  <select
                    value={leadForm.category}
                    onChange={(e) => setLeadForm({ ...leadForm, category: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] transition font-sans"
                  >
                    <option>Data Resilience & Cyber Recovery (Commvault / ExaGrid)</option>
                    <option>Hạ Tầng DC & Cloud (VergeOS)</option>
                    <option>Bảo Mật & An Toàn Thông Tin</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm text-slate-400 font-bold uppercase tracking-wider font-mono">Lời nhắn / Yêu cầu chi tiết</label>
                  <textarea
                    rows={2}
                    placeholder="Nêu rõ yêu cầu..."
                    value={leadForm.message}
                    onChange={(e) => setLeadForm({ ...leadForm, message: e.target.value })}
                    className="bg-slate-900 border border-slate-800 rounded-lg py-2.5 px-3.5 text-sm text-white focus:outline-none focus:border-[#f37021] focus:bg-slate-955 transition resize-none font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full mt-3 py-3.5 bg-[#f37021] hover:bg-[#d95d10] hover:shadow-[0_0_20px_rgba(243,112,33,0.5)] text-white font-bold transition-all duration-300 rounded text-sm uppercase tracking-wider font-mono shadow-md"
                >
                  Gửi Thông Tin Đăng Ký
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
