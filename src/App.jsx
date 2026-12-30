import React, { useEffect, useState } from 'react';

// --- คอมโพเนนต์สำหรับสไลด์รูปภาพแบบ Premium (อัปเดตแก้ปัญหากดแล้วโหลดช้า) ---
const ActivityGallery = ({ imgs, title }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextImg = () => setCurrentIndex((prev) => (prev + 1) % imgs.length);
  const prevImg = () => setCurrentIndex((prev) => (prev - 1 + imgs.length) % imgs.length);

  return (
    <div className="w-full h-56 relative group bg-[#FAFAFA] border-b border-slate-200 overflow-hidden">

      {/* วนลูปโหลดรูปภาพทั้งหมดมาวางซ้อนกันไว้ล่วงหน้า */}
      {imgs.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`${title} ${index + 1}`}
          loading="lazy"
          className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-500 p-4 ${index === currentIndex
            ? 'opacity-100 z-10'
            : 'opacity-0 z-0 pointer-events-none'
            }`}
          onError={(e) => {
            e.target.src = `https://via.placeholder.com/400x300?text=Photo+${index + 1}`;
            e.target.className = "absolute top-0 left-0 w-full h-full object-contain opacity-30 p-4";
          }}
        />
      ))}

      {/* ปุ่มกดและตัวเลขหน้า */}
      {imgs.length > 1 && (
        <>
          <button onClick={prevImg} className="absolute left-3 top-1/2 -translate-y-1/2 bg-white text-slate-800 p-2 border border-slate-200 opacity-90 hover:opacity-100 hover:bg-[#0F172A] hover:text-white transition-all shadow-sm cursor-pointer z-20">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"></path></svg>
          </button>

          <button onClick={nextImg} className="absolute right-3 top-1/2 -translate-y-1/2 bg-white text-slate-800 p-2 border border-slate-200 opacity-90 hover:opacity-100 hover:bg-[#0F172A] hover:text-white transition-all shadow-sm cursor-pointer z-20">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"></path></svg>
          </button>

          <div className="absolute bottom-3 right-3 px-2 py-1 bg-white border border-slate-200 text-slate-800 text-[10px] font-mono tracking-widest z-20 shadow-sm">
            {currentIndex + 1} / {imgs.length}
          </div>
        </>
      )}
    </div>
  );
};

const lunaImages = [
  {
    src: "/d7.png",
    alt: "Luna Day - Main Interface",
  },
  {
    src: "/d1.jfif",
    alt: "Luna Day - Project Screenshot 2",
  },
  {
    src: "/d2.jfif",
    alt: "Luna Day - Project Screenshot 3",
  },
  {
    src: "/d3.jfif",
    alt: "Luna Day - Project Screenshot 4",
  },
  {
    src: "/d4.jfif",
    alt: "Luna Day - Project Screenshot 5",
  },
];

const LunaGallery = () => {
  const [currentIndex, setCurrentIndex] = React.useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % lunaImages.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + lunaImages.length) % lunaImages.length
    );
  };

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % lunaImages.length);
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full p-8 md:p-12 bg-[#FAFAFA] border-b border-slate-200">

      <div className="relative max-w-4xl mx-auto overflow-hidden">

        {/* Slides */}
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {lunaImages.map((img, index) => (
            <div
              key={index}
              className="min-w-full h-[280px] md:h-[400px] flex items-center justify-center"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="max-w-full max-h-full object-contain drop-shadow-md"
              />
            </div>
          ))}
        </div>

        {/* Previous */}
        <button
          onClick={prevSlide}
          aria-label="Previous image"
          className="absolute left-2 top-1/2 -translate-y-1/2
          w-10 h-10 rounded-full bg-white/90 shadow-md
          text-slate-700 hover:bg-[#A38A58] hover:text-white transition"
        >
          ❮
        </button>

        {/* Next */}
        <button
          onClick={nextSlide}
          aria-label="Next image"
          className="absolute right-2 top-1/2 -translate-y-1/2
          w-10 h-10 rounded-full bg-white/90 shadow-md
          text-slate-700 hover:bg-[#A38A58] hover:text-white transition"
        >
          ❯
        </button>

      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {lunaImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            aria-label={`Go to image ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${currentIndex === index
              ? "w-7 bg-[#A38A58]"
              : "w-2 bg-slate-300"
              }`}
          />
        ))}
      </div>

      {/* Counter */}
      <p className="text-center mt-3 text-[10px] font-mono tracking-widest text-slate-400">
        {String(currentIndex + 1).padStart(2, "0")} /{" "}
        {String(lunaImages.length).padStart(2, "0")}
      </p>

    </div>
  );
};
// --------------------------------------------------------

function App() {
  const [locked, setLocked] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  // 🔴 สคริปต์ตรวจจับการเลื่อนจอ (ปรับให้เลื่อนขึ้นก็มีแอนิเมชันเหมือนเลื่อนลง)
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active'); // โชว์เมื่อเลื่อนมาถึง
        } else {
          entry.target.classList.remove('active'); // ซ่อนเมื่อเลื่อนผ่านไป (เพื่อให้มีเอฟเฟกต์ตอนเลื่อนกลับ)
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    const t = setTimeout(() => setLocked(true), 150);
    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen selection:bg-[#C5A880] selection:text-white" style={{ background: 'var(--paper)', color: 'var(--ink)', fontFamily: 'var(--font-body)' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600&family=Space+Mono:wght@400;700&display=swap');

        /* Smooth Scroll */
        html { scroll-behavior: smooth;
        color-scheme: light; }

        :root {
        color-scheme: light;
          --paper: #FFFFFF; 
          --surface: #FAFAFA;
          --ink: #0F172A; 
          --muted: #64748B;
          --line: #E2E8F0;
          --gold: #A38A58; 
          --gold-light: #FDFBF7;
          --font-display: 'Space Grotesk', sans-serif;
          --font-body: 'Inter', sans-serif;
          --font-mono: 'Space Mono', monospace;
        }

        /* แอนิเมชัน Fade-in-up */
        .reveal {
          opacity: 0;
          transform: translateY(40px);
          transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
        }
        .reveal.active {
          opacity: 1;
          transform: translateY(0);
        }

        .delay-100 { transition-delay: 100ms; }
        .delay-200 { transition-delay: 200ms; }
        .delay-300 { transition-delay: 300ms; }

        .premium-bg {
          background-image:
            linear-gradient(rgba(15, 23, 42, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(15, 23, 42, 0.02) 1px, transparent 1px);
          background-size: 40px 40px;
        }

        .premium-shadow { 
          box-shadow: 0 4px 20px rgba(15, 23, 42, 0.03); 
          transition: all 0.5s cubic-bezier(0.16, 1, 0.3, 1); 
        }
        .premium-shadow:hover { 
          box-shadow: 0 15px 40px rgba(15, 23, 42, 0.08); 
          transform: translateY(-4px); 
          border-color: var(--gold);
        }

        .img-frame { position: relative; }
        .img-frame::after {
          content: ''; position: absolute; top: 15px; left: 15px; width: 100%; height: 100%;
          border: 1px solid var(--gold); z-index: 0; transition: all 0.5s ease;
        }
        .img-frame:hover::after { top: 10px; left: 10px; }

        .underline-gold { position: relative; display: inline-block; }
        .underline-gold::after {
          content: ''; position: absolute; left: 0; bottom: 4px; height: 4px; width: 100%;
          background: var(--gold-light); border-bottom: 1px solid var(--gold); z-index: -1; 
        }

        .btn-outline { 
          border: 1px solid var(--ink); transition: all 0.3s ease; text-transform: uppercase;
          letter-spacing: 0.1em; font-size: 0.75rem;
        }
        .btn-outline:hover { background: var(--ink); color: var(--paper); }
        
        .btn-solid { 
          background: var(--ink); color: white; transition: all 0.3s ease; text-transform: uppercase;
          letter-spacing: 0.1em; font-size: 0.75rem;
        }
        .btn-solid:hover { background: var(--gold); }

        .row-hover { transition: all 0.3s ease; }
        .row-hover:hover { background: var(--surface); border-radius: 8px; }
        
        .pill { 
          font-family: var(--font-body); font-size: 0.7rem; border: 1px solid var(--line); 
          color: var(--ink); padding: 4px 12px; background: var(--surface);
        }
      `}</style>

      {/* Nav */}
      {/* Nav */}
      <nav className="sticky top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center relative">

          {/* โลโก้ / ชื่อเว็บ */}
          <div className="font-display font-bold tracking-widest uppercase text-sm z-50" style={{ color: 'var(--ink)' }}>
            Portfolio
          </div>

          {/* 1. เมนูสำหรับจอคอม (Desktop) โชว์แบบแนวนอนปกติ */}
          <div className="hidden md:flex space-x-8 text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
            <a href="#about" className="hover:text-[#0F172A] transition-colors">Home</a>
            <a href="#profile" className="hover:text-[#0F172A] transition-colors">Profile</a>
            <a href="#skills" className="hover:text-[#0F172A] transition-colors">Skills</a>
            <a href="#experience" className="hover:text-[#0F172A] transition-colors">Internship</a>
            <a href="#projects" className="hover:text-[#0F172A] transition-colors">Projects</a>
            <a href="#activities" className="hover:text-[#0F172A] transition-colors">Activities</a>
          </div>

          {/* 2. ปุ่ม Hamburger สำหรับมือถือ (Mobile) */}
          <button
            className="md:hidden p-2 -mr-2 text-slate-800 z-50 focus:outline-none"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              // ไอคอนกากบาท (ตอนเปิดเมนู)
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            ) : (
              // ไอคอน 3 ขีด (ตอนปิดเมนู)
              <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16"></path>
              </svg>
            )}
          </button>
        </div>

        {/* 3. ดรอปดาวน์เมนูสำหรับมือถือ (ปรับตำแหน่งและจัดข้อความใหม่) */}
        <div className={`md:hidden absolute top-full right-6 w-48 bg-white border border-slate-200 shadow-xl rounded-md flex-col ${isMobileMenuOpen ? 'flex' : 'hidden'}`}>
          <div className="flex flex-col w-full py-2 text-xs font-semibold tracking-widest uppercase text-left" style={{ color: 'var(--ink)' }}>
            <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 hover:bg-slate-50 transition-colors">Home</a>
            <a href="#profile" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 hover:bg-slate-50 transition-colors">Profile</a>
            <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 hover:bg-slate-50 transition-colors">Skills</a>
            <a href="#experience" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 hover:bg-slate-50 transition-colors">Internship</a>
            <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className="px-5 py-3 hover:bg-slate-50 transition-colors">Projects</a>
          </div>
        </div>
      </nav>

      <main className="pb-8 overflow-hidden">

        {/* Hero Section */}
        <section id="about" className="premium-bg relative max-w-5xl mx-auto px-6 py-24 md:py-32 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
          <div className="md:col-span-7 flex flex-col items-start text-left z-10">
            <h1 className="reveal active text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] " style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>
              Hi, I'm <span className="underline-gold cursor">Aumboon</span><br />Rapanusit.
            </h1>
            <h2 className="reveal active delay-100 mt-6 text-xl md:text-2xl font-light tracking-wide" style={{ color: 'var(--muted)', fontFamily: 'var(--font-display)' }}>
              Business Analyst
            </h2>
            <p className="reveal active delay-200 mt-8 text-sm md:text-base leading-relaxed max-w-xl font-light text-justify indent-8" style={{ color: 'var(--muted)' }}>
              Recent Computer Science graduate with experience in
              IT system support, requirement analysis, and academic
              project development. Skilled in problem analysis,
              system testing, process documentation, and stakeholder
              coordination. Interested in applying analytical and
              technical skills to bridge business needs with
              technology solutions as a Business Analyst.
            </p>
            <div className="reveal active delay-300 mt-12 flex flex-col sm:flex-row gap-4">
              <a href="#projects" className="btn-solid px-8 py-3.5 font-bold text-center">
                View Projects
              </a>
              <a href="#profile" className="btn-outline px-8 py-3.5 font-bold text-center bg-white">
                My Profile
              </a>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end w-full mt-10 md:mt-0 reveal active delay-300">
            <div className="img-frame w-64 h-80 md:w-80 md:h-[26rem]">
              <img
                src="/pic.jpg"
                alt="Aumboon Raphanusit"
                loading="eager"
                fetchPriority="high"
                className="relative w-full h-full object-cover z-10 premium-shadow border border-slate-100 bg-white p-2"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/400x500?text=Portrait'; }}
              />
            </div>
          </div>
        </section>

        {/* Profile & Education */}
        <section id="profile" className="reveal max-w-5xl mx-auto px-6 py-20" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16">

            <div className="md:col-span-4 flex flex-col items-start text-left">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8" style={{ color: 'var(--gold)' }}>Personal Details</h3>
              <div className="space-y-8 text-sm w-full text-left" style={{ color: 'var(--ink)' }}>
                <div className="flex flex-col border-l-2 pl-4 text-left w-full" style={{ borderColor: 'var(--line)' }}>
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--muted)' }}>Age</span>
                  <span className="font-medium text-base">24 Years old</span>
                </div>
                <div className="flex flex-col border-l-2 pl-4 text-left w-full" style={{ borderColor: 'var(--line)' }}>
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--muted)' }}>Phone</span>
                  <span className="font-medium text-base">096-198-9147</span>
                </div>
                <div className="flex flex-col border-l-2 pl-4 text-left w-full" style={{ borderColor: 'var(--line)' }}>
                  <span className="text-[10px] font-bold uppercase tracking-widest mb-1" style={{ color: 'var(--muted)' }}>Email</span>
                  <span className="font-medium text-base">aum.14024@gmail.com</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8 flex flex-col items-start text-left">
              <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-8" style={{ color: 'var(--gold)' }}>Education Background</h3>
              <div className="flex flex-col gap-10 w-full text-left">
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 pb-10 text-left w-full" style={{ borderBottom: '1px solid var(--line)' }}>
                  <div className="md:w-32 font-mono text-sm font-bold mt-1 text-left shrink-0" style={{ color: 'var(--ink)' }}>2021 - 2026</div>
                  <div className="text-left w-full">
                    <h4 className="text-lg font-bold leading-snug text-left" style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>Bachelor of Science in Computer Science</h4>
                    <p className="text-sm mt-2 font-medium text-left" style={{ color: 'var(--muted)' }}>Thammasat University</p>
                  </div>
                </div>
                <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8 text-left w-full">
                  <div className="md:w-32 font-mono text-sm font-bold mt-1 text-left shrink-0" style={{ color: 'var(--ink)' }}>2014 - 2019</div>
                  <div className="text-left w-full">
                    <h4 className="text-lg font-bold leading-snug text-left" style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>High School</h4>
                    <p className="text-sm mt-2 font-medium text-left" style={{ color: 'var(--muted)' }}>Suankularb Wittayalai Rangsit School</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Skills Section */}
        <section id="skills" className="reveal max-w-5xl mx-auto px-6 py-20" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h3 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Computer Skills</h3>
            <p className="text-xs font-bold tracking-widest uppercase mt-4 md:mt-0" style={{ color: 'var(--gold)' }}>Bridging Code & Business</p>
          </div>

          <div className="border-t border-slate-200">
            {[
              { title: 'Computer Languages', items: ['HTML', 'CSS', 'JavaScript', 'C Programming', 'SQL', 'Python'] },
              { title: 'Microsoft Offices', items: ['Word', ' Excel', 'PowerPoint'] },
              { title: 'Tools', items: ['Figma', 'Canva', 'Draw.io'] },
              { title: 'System & Database Design', items: ['UML Diagrams', 'Entity-Relationship Diagram'] },
            ].map((group) => (
              <div key={group.title} className="row-hover grid grid-cols-1 md:grid-cols-12 gap-6 py-8 border-b border-slate-200">
                <div className="md:col-span-4 flex items-start mt-1">
                  <h4 className="text-base font-bold uppercase tracking-wider" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>{group.title}</h4>
                </div>
                <div className="md:col-span-8 flex flex-wrap gap-3">
                  {group.items.map((item) => (
                    <span key={item} className="pill">{item}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section id="experience" className="reveal max-w-5xl mx-auto px-6 py-20" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="flex flex-col md:flex-row justify-between items-baseline mb-12">
            <h3 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)' }}>Internship</h3>
            <p className="text-xs font-bold tracking-widest uppercase mt-4 md:mt-0" style={{ color: 'var(--gold)' }}>Internship Timeline</p>
          </div>

          <div className="premium-shadow p-8 md:p-12 bg-white border border-slate-200 relative">
            <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[var(--gold)]"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[var(--gold)]"></div>

            <div className="flex flex-col md:flex-row gap-10 md:gap-16">
              <div className="md:w-1/3 flex flex-col">
                <h4 className="text-xl font-bold mb-2 text-left" style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>Business Analyst Intern</h4>
                <span className="font-mono text-xs font-bold tracking-widest mb-3 text-left" style={{ color: 'var(--gold)' }}>Minerva Consultant Co., Ltd.</span>
                <span className="font-mono text-xs font-bold tracking-widest mb-3 text-left" style={{ color: 'var(--gold)' }}>JUN — AUG 2025</span>
                <div className="w-8 h-[1px] bg-slate-300 mt-4 mb-2"></div>
              </div>

              <div className="md:w-2/3 w-full">
                <ul className="space-y-5 text-sm leading-relaxed text-left" style={{ color: 'var(--muted)' }}>
                  <li className="flex items-start text-left w-full">
                    <span className="mr-4 text-[9px] mt-1.5 shrink-0" style={{ color: 'var(--gold)' }}>■</span>
                    <span className="w-full">Documented meeting minutes and summarized key action items to support project workflow.</span>
                  </li>
                  <li className="flex items-start text-left w-full">
                    <span className="mr-4 text-[9px] mt-1.5 shrink-0" style={{ color: 'var(--gold)' }}>■</span>
                    <span className="w-full">Created and organized comprehensive User Manuals to assist end-users.</span>
                  </li>
                  <li className="flex items-start text-left w-full">
                    <span className="mr-4 text-[9px] mt-1.5 shrink-0" style={{ color: 'var(--gold)' }}>■</span>
                    <span className="w-full">Conducted product comparisons and prepared presentation materials for the team.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Projects Header */}
        <section id="projects" className="reveal max-w-5xl mx-auto px-6 pt-20 pb-10" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="flex flex-col items-center text-center">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--gold)' }}>Selected Works</h3>
            <h2 className="text-4xl font-bold text-slate-900" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>Featured Projects.</h2>
          </div>
        </section>

        {/* Project 1: Luna Day */}
        <section className="reveal max-w-5xl mx-auto px-6 pb-20">
          <div className="premium-shadow bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="pt-10 pb-8 px-8 md:pt-12 md:pb-10 flex flex-col items-center justify-center text-center border-b border-slate-200 bg-white z-10 w-full">
              <h3 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>Luna Day</h3>
              <p className="text-lg text-slate-500 font-medium text-center max-w-2xl mx-auto">
                A deep learning and clinical rule-based system for menstrual blood clot segmentation (2026)
              </p>
              <div className="flex flex-wrap justify-center gap-2 mt-5">
                <span className="px-4 py-2 bg-[#A38A58]/10 text-[#927746] text-xs font-semibold tracking-wide rounded-full">
                  Research Project
                </span>

                <span className="px-4 py-2 bg-[#A38A58]/10 text-[#927746] text-xs font-semibold tracking-wide rounded-full">
                  Oral Presentation
                </span>

                <span className="px-4 py-2 bg-[#A38A58]/10 text-[#927746] text-xs font-semibold tracking-wide rounded-full">
                  RAAI 2026 · NUS, Singapore
                </span>
              </div>
            </div>
            <LunaGallery />
            <div className="mt-8">
              <h4 className="text-lg font-bold text-slate-900 mb-2">
                Research Presentation
              </h4>

              <p className="text-slate-600 leading-relaxed">
                Presented the research paper (Paper ID: SG143)
                as an Oral Presentation at RAAI 2026.
                <br />
                National University of Singapore (NUS), Singapore.
              </p>
            </div>
            <div className="p-8 md:p-14">
              <div className="mb-10 pb-6 border-b border-slate-100 flex justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[#FDFBF7] border border-[#EBE3D5]" style={{ color: 'var(--gold)' }}>
                  Role: Researcher/ Business Analyst/ AI/ML Developer
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">The Challenge</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Researching and developing a system that applies Deep Learning to analyze and segment menstrual blood images (differentiating blood clots, tissue, and normal blood areas), while integrating AI results with a Clinical Rule-based System for preliminary screening.</p>
                </div>
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">My Contribution</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Led the research and development process. Gathered requirements by consulting medical professionals to study symptoms and screening guidelines. Analyzed the data to design questionnaires and Clinical Rule-based logic. Developed and tested the model, compared backbones and learning rates, and evaluated performance using statistical metrics.</p>
                </div>
              </div>
            </div>
            <div className="px-8 py-6 md:px-14 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-2">
              {['NumPy', 'PyTorch', 'InceptionResNetV2', 'U-Net', 'Google Collab', 'Roboflow', 'Flowchart'].map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1.5 shadow-sm">{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Project 2: EDMS */}
        <section className="reveal max-w-5xl mx-auto px-6 pb-20">
          <div className="premium-shadow bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="pt-10 pb-8 px-8 md:pt-12 md:pb-10 flex flex-col items-center justify-center text-center border-b border-slate-200 bg-white z-10 w-full">
              <h3 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>Electronic Document Management System</h3>
              <p className="text-lg text-slate-500 font-medium text-center max-w-2xl mx-auto">for Computer Science Department (2024)</p>
            </div>
            <div className="w-full flex flex-col md:flex-row justify-center items-center gap-10 p-8 md:p-12 bg-[#FAFAFA] border-b border-slate-200 relative overflow-hidden">
              <img src="/login.png" alt="EDMS Login" loading="lazy" className="max-h-[250px] md:max-h-[350px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/500x400?text=Login+UI'; }} />
              <img src="/erdcs267.png" alt="ER Diagram" loading="lazy" className="max-h-[250px] md:max-h-[350px] w-auto object-contain drop-shadow-md bg-white p-2 border border-slate-100" onError={(e) => { e.target.src = 'https://via.placeholder.com/500x400?text=ER+Diagram'; }} />
            </div>
            <div className="p-8 md:p-14">
              <div className="mb-10 pb-6 border-b border-slate-100 flex justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[#FDFBF7] border border-[#EBE3D5]" style={{ color: 'var(--gold)' }}>
                  Role: System Analyst / Business Analyst
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">The Challenge</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">The document management process within the Computer Science Department (Thammasat University) was complex and highly paper-dependent. An EDMS was required to streamline workflows and enhance data access security.</p>
                </div>
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">My Contribution</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Gathered and analyzed requirements from actual users. Designed the database architecture to effectively support complex document relationships and user access permissions.</p>
                </div>
              </div>
            </div>
            <div className="px-8 py-6 md:px-14 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-2">
              {['Draw.io', 'Figma', 'Swimlane Diagram', 'ERD'].map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1.5 shadow-sm">{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Project 3: GoodNotes */}
        <section className="reveal max-w-5xl mx-auto px-6 pb-20">
          <div className="premium-shadow bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="pt-10 pb-8 px-8 md:pt-12 md:pb-10 flex flex-col items-center justify-center text-center border-b border-slate-200 bg-white z-10 w-full">
              <h3 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>GoodNotes UI Redesign</h3>
              <p className="text-lg text-slate-500 font-medium text-center max-w-2xl mx-auto">Addressing usability issues through design enhancements (2024)</p>
            </div>
            <div className="w-full flex flex-col md:flex-row justify-center items-center gap-10 p-8 md:p-12 bg-[#FAFAFA] border-b border-slate-200 relative overflow-hidden">
              <img src="/p3-1.png" alt="GoodNotes 1" loading="lazy" className="max-h-[250px] md:max-h-[350px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/500x400?text=Screen+1'; }} />
              <img src="/p3-2.png" alt="GoodNotes 2" loading="lazy" className="max-h-[250px] md:max-h-[350px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/500x400?text=Screen+2'; }} />
            </div>
            <div className="p-8 md:p-14">
              <div className="mb-10 pb-6 border-b border-slate-100 flex justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[#FDFBF7] border border-[#EBE3D5]" style={{ color: 'var(--gold)' }}>
                  Role: UX/UI Researcher / Designer
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">The Challenge</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Some users experienced usability issues and limitations that negatively impacted their note-taking and document management experience, necessitating an analysis to improve the system.</p>
                </div>
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">My Contribution</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Conducted comprehensive user research to deeply understand user pain points. Redesigned the user interface (UI) to resolve specific flaws and better respond to user needs.</p>
                </div>
              </div>
            </div>
            <div className="px-8 py-6 md:px-14 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-2">
              {['Figma'].map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1.5 shadow-sm">{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Project 4: Mailbox iOS Redesign */}
        <section className="reveal max-w-5xl mx-auto px-6 pb-20">
          <div className="premium-shadow bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="pt-10 pb-8 px-8 md:pt-12 md:pb-10 flex flex-col items-center justify-center text-center border-b border-slate-200 bg-white z-10 w-full">
              <h3 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>Mailbox iOS UI Redesign</h3>
              <p className="text-lg text-slate-500 font-medium text-center max-w-2xl mx-auto">Addressing user issues on mobile platforms (2024)</p>
            </div>
            <div className="w-full flex flex-col md:flex-row justify-center items-center gap-6 p-8 md:p-12 bg-[#FAFAFA] border-b border-slate-200 relative overflow-hidden">
              <img src="/p4-1.png" alt="Mailbox 1" loading="lazy" className="max-h-[220px] md:max-h-[300px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=App+1'; }} />
              <img src="/p4-2.png" alt="Mailbox 2" loading="lazy" className="max-h-[220px] md:max-h-[300px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=App+2'; }} />
              <img src="/p4-3.png" alt="Mailbox 3" loading="lazy" className="max-h-[220px] md:max-h-[300px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/300x400?text=App+3'; }} />
            </div>
            <div className="p-8 md:p-14">
              <div className="mb-10 pb-6 border-b border-slate-100 flex justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[#FDFBF7] border border-[#EBE3D5]" style={{ color: 'var(--gold)' }}>
                  Role: UX/UI Designer
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">The Challenge</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">The Mailbox application on iOS had user flows that caused confusion and failed to align with standard mobile application design principles.</p>
                </div>
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">My Contribution</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Analyzed problems based on actual usage and designed UI enhancements to elevate and create a smoother, more intuitive user experience on the iOS platform.</p>
                </div>
              </div>
            </div>
            <div className="px-8 py-6 md:px-14 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-2">
              {['Figma'].map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1.5 shadow-sm">{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Project 5: Book Rental */}
        <section className="reveal max-w-5xl mx-auto px-6 pb-20">
          <div className="premium-shadow bg-white border border-slate-200 overflow-hidden flex flex-col">
            <div className="pt-10 pb-8 px-8 md:pt-12 md:pb-10 flex flex-col items-center justify-center text-center border-b border-slate-200 bg-white z-10 w-full">
              <h3 className="text-3xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'var(--font-display)' }}>Book Rental Web Application</h3>
              <p className="text-lg text-slate-500 font-medium text-center max-w-2xl mx-auto">E-commerce frontend logic and user interface (2023)</p>
            </div>
            <div className="w-full flex justify-center items-center p-8 md:p-12 bg-[#FAFAFA] border-b border-slate-200 relative overflow-hidden">
              <img src="/p5-1.png" alt="Book Rental" loading="lazy" className="max-h-[250px] md:max-h-[350px] w-auto object-contain drop-shadow-md" onError={(e) => { e.target.src = 'https://via.placeholder.com/800x400?text=Book+Rental+App'; }} />
            </div>
            <div className="p-8 md:p-14">
              <div className="mb-10 pb-6 border-b border-slate-100 flex justify-center">
                <span className="text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 bg-[#FDFBF7] border border-[#EBE3D5]" style={{ color: 'var(--gold)' }}>
                  Role: Frontend Developer / UI Designer
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">The Challenge</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Developing an online book rental system to facilitate seamless user transactions via a website.</p>
                </div>
                <div>
                  <h5 className="font-bold mb-4 uppercase tracking-wider text-xs text-slate-800">My Contribution</h5>
                  <p className="text-sm leading-relaxed text-slate-600 font-light text-justify indent-8">Responsible for designing the website interface and developing the frontend logic, with a primary focus on the shopping cart system.</p>
                </div>
              </div>
            </div>
            <div className="px-8 py-6 md:px-14 bg-slate-50 border-t border-slate-200 flex flex-wrap gap-2">
              {['HTML', 'CSS', 'JavaScript'].map(tech => (
                <span key={tech} className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-white border border-slate-200 px-3 py-1.5 shadow-sm">{tech}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Activities Section */}

        <section id="activities" className="reveal max-w-5xl mx-auto px-6 py-20" style={{ borderTop: '1px solid var(--line)' }}>
          <div className="flex flex-col items-center text-center mb-16">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase mb-4" style={{ color: 'var(--gold)' }}>Beyond The Screen</h3>
            <h2 className="text-3xl font-bold" style={{ fontFamily: 'var(--font-display)', color: 'var(--ink)' }}>Extracurricular Activities.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                year: '2023 & 2025 ',
                title: 'Science Faculty Volunteer Camp',
                role: 'Volunteer',
                desc: "Participated in the faculty's volunteer camp, engaging in community service and developing teamwork skills.",
                imgs: ['/c1.png', '/c2.png', '/c3.png', '/c4.png']
              },
              {
                year: '2023 & 2024',
                title: 'Runtime Staff',
                role: 'Schedule Coordinator',
                desc: 'Managed event timelines and activity schedules, coordinating with various teams to ensure the event ran on time.',
                imgs: ['/r2.png', '/r1.png']
              },
              {
                year: '2023',
                title: 'CS Department Presenter',
                role: 'Presenter / Ambassador',
                desc: "Acted as a student representative for the Computer Science Department's promotional media and photoshoots.",
                imgs: ['/p1.png']
              },
              {
                year: '2023',
                title: 'Freshmen Orientation Head',
                role: 'Head of Orientation',
                desc: 'Led the design and planning of orientation activities, managed the team, oversaw the overall event, and resolved on-site issues to achieve event objectives',
                imgs: ['/r3.png', '/r4.png']
              },
              {
                year: '2023 & 2024',
                title: 'Open House & Orientation',
                role: 'Mentor / Staff',
                desc: 'Shared personal academic experiences and provided guidance to prospective students',
                imgs: ['/o1.png', '/o2.png', '/s1.png']
              },
            ].map((activity, index) => (

              <div
                key={index}
                className="premium-shadow flex flex-col bg-white border border-slate-200"
              >
                <ActivityGallery imgs={activity.imgs} title={activity.title} />

                <div className="p-8 flex flex-col flex-1">
                  <span className="font-mono text-[10px] font-bold mb-3 tracking-widest uppercase" style={{ color: 'var(--gold)' }}>{activity.year}</span>
                  <h4 className="text-base font-bold mb-4 leading-snug" style={{ color: 'var(--ink)', fontFamily: 'var(--font-display)' }}>{activity.title}</h4>

                  <p className="text-xs leading-relaxed mb-8 font-light text-justify indent-8 hyphens-auto" style={{ color: 'var(--muted)' }} lang="en">
                    {activity.desc}
                  </p>
                  <div className="mt-auto">
                    <span className="px-3 py-1.5 bg-slate-50 border border-slate-200 text-slate-600 text-[9px] font-bold uppercase tracking-widest">
                      {activity.role}
                    </span>
                  </div>
                </div>

              </div>
            ))}
            <a
              href="#activities"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-5 py-3 hover:bg-slate-50 transition-colors"
            >
              Activities
            </a>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 bg-white flex justify-center">
        <div className="max-w-4xl px-6 w-full flex flex-col items-center text-center">
          <h2 className="text-xl font-bold text-slate-800 mb-2" style={{ color: 'var(--ink)' }} >Let's Connect</h2>
          <p className="text-sm text-slate-500 max-w-md leading-relaxed text-center">
            Currently seeking Business Analyst opportunities to bridge the gap between technical solutions and business strategy.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default App;