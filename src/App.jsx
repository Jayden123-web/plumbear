import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Phone, ArrowRight, ArrowUpRight, Activity, Clock, ShieldCheck, CheckCircle2, ChevronRight, Wrench, Droplet, Star, Calendar } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// --- REUSABLE COMPONENTS ---

const MagneticButton = ({ children, className = '', onClick, variant = 'primary' }) => {
  const baseClasses = "magnetic-btn group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-medium tracking-wide text-sm";
  const variants = {
    primary: "bg-champagne text-obsidian",
    outline: "border border-slate/30 text-obsidian hover:border-champagne hover:bg-champagne/10",
    dark: "bg-obsidian text-ivory hover:bg-slate",
  };
  
  return (
    <button className={`${baseClasses} ${variants[variant]} ${className}`} onClick={onClick}>
      {variant === 'primary' && (
        <span className="absolute inset-0 bg-white/20 translate-y-full btn-bg-slide rounded-full pointer-events-none"></span>
      )}
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

// --- SECTION COMPONENTS ---

const Navbar = () => {
  const navRef = useRef(null);
  
  useEffect(() => {
    let ctx = gsap.context(() => {
      ScrollTrigger.create({
        start: 'top -100',
        end: 99999,
        toggleClass: { className: 'nav-scrolled', targets: navRef.current },
        onToggle: (self) => {
          if (self.isActive) {
            gsap.to(navRef.current, { backgroundColor: 'rgba(250, 248, 245, 0.8)', color: '#0D0D12', borderColor: 'rgba(42, 42, 53, 0.1)', duration: 0.3 });
          } else {
            gsap.to(navRef.current, { backgroundColor: 'transparent', color: '#FAF8F5', borderColor: 'transparent', duration: 0.3 });
          }
        }
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-6 left-0 right-0 z-40 flex justify-center px-4 pointer-events-none">
      <nav ref={navRef} className="pointer-events-auto flex items-center justify-between px-6 py-3 rounded-full border border-transparent text-ivory backdrop-blur-xl transition-colors duration-300 w-full max-w-5xl">
        <div className="font-sans font-bold text-lg tracking-tight flex items-center gap-2">
          <Droplet className="w-5 h-5 text-champagne" />
          The Plumbear
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {['Services', 'Philosophy', 'Protocol'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="interactive-lift opacity-80 hover:opacity-100 hover:text-champagne transition-colors">
              {item}
            </a>
          ))}
        </div>
        <MagneticButton variant="primary" className="py-2.5 px-6 !text-xs hidden md:flex">
          <Phone className="w-3.5 h-3.5" />
          1-833-686-2327
        </MagneticButton>
      </nav>
    </div>
  );
};

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.hero-text', { y: 40, opacity: 0, duration: 1.2, stagger: 0.08, delay: 0.2 })
        .from('.hero-cta', { y: 20, opacity: 0, duration: 1 }, '-=0.8');
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative h-[100dvh] flex flex-col justify-end p-8 md:p-16 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?q=80&w=2070&auto=format&fit=crop" 
          alt="Dark luxury interior" 
          className="w-full h-full object-cover object-center scale-105 transform"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/80 to-obsidian/30"></div>
      </div>
      
      <div className="relative z-10 max-w-4xl pb-12 md:pb-20 w-full md:w-2/3">
        <h1 className="flex flex-col text-ivory">
          <span className="hero-text font-sans font-bold text-2xl md:text-4xl tracking-tight uppercase text-champagne mb-2">
            Exclusive service meets
          </span>
          <span className="hero-text font-drama italic text-7xl md:text-[8rem] leading-[0.9] tracking-tighter">
            Precision plumbing.
          </span>
        </h1>
        <p className="hero-text mt-8 text-ivory/70 max-w-lg text-lg md:text-xl font-sans leading-relaxed">
          Winnipeg's premier plumbing atelier. Reliable solutions for residential and commercial estates with uncompromising quality.
        </p>
        <div className="hero-cta mt-10 flex flex-col sm:flex-row gap-4">
          <MagneticButton variant="primary">
            <Phone className="w-4 h-4" />
            Request Dispatch
          </MagneticButton>
          <MagneticButton variant="outline" className="text-ivory border-ivory/20 hover:border-ivory">
            Explore Protocol
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

// Card 1: Diagnostic Shuffler
const DiagnosticShuffler = () => {
  const [labels, setLabels] = useState(["Dispatch Initiated", "Unit in Transit", "Arrival Imminent"]);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setLabels(prev => {
        const newArr = [...prev];
        newArr.unshift(newArr.pop());
        return newArr;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-ivory border border-slate/10 radius-sys p-8 shadow-xl shadow-obsidian/5 flex flex-col h-[400px]">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-champagne/20 flex items-center justify-center text-champagne">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-xl text-obsidian">15-Min Response</h3>
          <p className="text-sm text-slate/70">Same-day priority dispatch</p>
        </div>
      </div>
      
      <div className="relative flex-1 flex items-center justify-center">
        {labels.map((label, i) => {
          const isTop = i === 0;
          return (
            <div 
              key={label}
              className="absolute w-full p-4 rounded-2xl border border-slate/10 bg-white shadow-sm flex items-center justify-between transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
              style={{
                transform: `translateY(${i * 20}px) scale(${1 - i * 0.05})`,
                opacity: 1 - i * 0.3,
                zIndex: 10 - i,
              }}
            >
              <span className="font-data text-sm font-medium text-obsidian">{label}</span>
              {isTop && <Activity className="w-4 h-4 text-champagne animate-pulse" />}
            </div>
          );
        })}
      </div>
    </div>
  );
};

// Card 2: Telemetry Typewriter
const TelemetryTypewriter = () => {
  const messages = ["Verifying credentials...", "Background check complete.", "Fully insured & certified.", "Ready for deployment."];
  const [text, setText] = useState("");
  const [msgIdx, setMsgIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    if (charIdx < messages[msgIdx].length) {
      const timeout = setTimeout(() => {
        setText(prev => prev + messages[msgIdx][charIdx]);
        setCharIdx(prev => prev + 1);
      }, 50 + Math.random() * 50);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText("");
        setCharIdx(0);
        setMsgIdx((prev) => (prev + 1) % messages.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [charIdx, msgIdx]);

  return (
    <div className="bg-ivory border border-slate/10 radius-sys p-8 shadow-xl shadow-obsidian/5 flex flex-col h-[400px]">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-slate text-ivory flex items-center justify-center">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-xl text-obsidian">Elite Plumbers</h3>
          <p className="text-sm text-slate/70">Qualified & Background-checked</p>
        </div>
      </div>

      <div className="flex-1 bg-obsidian rounded-2xl p-6 flex flex-col relative overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
          <span className="text-xs font-data text-ivory/50 uppercase tracking-wider">Live Telemetry</span>
        </div>
        <div className="font-data text-sm text-champagne leading-relaxed">
          <p className="opacity-50">&gt; INITIALIZING VETTING PROTOCOL</p>
          <p className="mt-2">&gt; {text}<span className="inline-block w-2 h-4 bg-champagne ml-1 animate-pulse"></span></p>
        </div>
      </div>
    </div>
  );
};

// Card 3: Cursor Protocol Scheduler
const CursorProtocolScheduler = () => {
  const containerRef = useRef(null);
  const cursorRef = useRef(null);
  const [activeDay, setActiveDay] = useState(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, repeatDelay: 1 });
      
      // Enter
      tl.set(cursorRef.current, { x: 0, y: 150, opacity: 0 })
        .to(cursorRef.current, { opacity: 1, duration: 0.3 })
        .to(cursorRef.current, { x: 120, y: 50, duration: 1, ease: 'power2.inOut' })
        // Click day
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .call(() => setActiveDay(2)) // Tuesday
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        // Move to save
        .to(cursorRef.current, { x: 200, y: 120, duration: 0.8, ease: 'power2.inOut', delay: 0.5 })
        // Click save
        .to(cursorRef.current, { scale: 0.8, duration: 0.1 })
        .to(cursorRef.current, { scale: 1, duration: 0.1 })
        .to(cursorRef.current, { opacity: 0, y: "+=30", duration: 0.5, delay: 0.5 })
        .call(() => setActiveDay(null));
        
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div ref={containerRef} className="bg-ivory border border-slate/10 radius-sys p-8 shadow-xl shadow-obsidian/5 flex flex-col h-[400px] relative">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-full bg-champagne text-obsidian flex items-center justify-center">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-xl text-obsidian">On-Site Estimates</h3>
          <p className="text-sm text-slate/70">Fair quotes before work begins</p>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center gap-6 relative">
        <div className="grid grid-cols-7 gap-2 w-full max-w-[240px]">
          {days.map((d, i) => (
            <div 
              key={i} 
              className={`aspect-square rounded-lg flex items-center justify-center text-sm font-medium transition-colors duration-300
                ${activeDay === i ? 'bg-champagne text-obsidian' : 'bg-slate/5 text-slate'}`}
            >
              {d}
            </div>
          ))}
        </div>
        
        <div className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-colors duration-300 ${activeDay !== null ? 'bg-obsidian text-champagne' : 'bg-slate/10 text-slate/50'}`}>
          Confirm Appointment
        </div>

        {/* Custom SVG Cursor */}
        <div ref={cursorRef} className="absolute top-0 left-0 pointer-events-none z-10 w-6 h-6">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5.5 3.21V20.8C5.5 21.46 6.3 21.79 6.77 21.32L11 17H18.5C19.05 17 19.5 16.55 19.5 16V14.5C19.5 14.15 19.32 13.84 19.03 13.67L6.67 2.67C6.18 2.24 5.5 2.59 5.5 3.21Z" fill="#0D0D12" stroke="white" strokeWidth="1.5"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Features = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        y: 60, opacity: 0, duration: 1, stagger: 0.15, ease: 'power3.out'
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="services" ref={sectionRef} className="py-24 md:py-32 px-6 md:px-12 bg-white relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="feature-card"><DiagnosticShuffler /></div>
          <div className="feature-card"><TelemetryTypewriter /></div>
          <div className="feature-card"><CursorProtocolScheduler /></div>
        </div>
      </div>
    </section>
  );
};

const Philosophy = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: 'top 60%' } });
      tl.from('.phil-line-1', { opacity: 0, y: 20, duration: 1, ease: 'power2.out' })
        .from('.phil-line-2', { opacity: 0, y: 40, duration: 1.5, ease: 'power3.out' }, '-=0.5');
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={sectionRef} className="py-32 md:py-48 px-6 bg-obsidian relative overflow-hidden flex items-center justify-center min-h-[80vh]">
      <div className="absolute inset-0 opacity-20 parallax-bg">
        <img 
          src="https://images.unsplash.com/photo-1540932239986-30128078f3c5?q=80&w=2000&auto=format&fit=crop" 
          alt="Dark architectural texture" 
          className="w-full h-[120%] object-cover object-center -translate-y-10"
        />
      </div>
      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <p className="phil-line-1 text-ivory/60 font-sans text-xl md:text-2xl mb-8 font-medium">
          Most plumbing focuses on: hidden fees and delayed response.
        </p>
        <p className="phil-line-2 text-ivory font-drama italic text-5xl md:text-7xl leading-tight">
          We focus on: <span className="text-champagne block md:inline mt-2 md:mt-0">guaranteed transparency.</span>
        </p>
      </div>
    </section>
  );
};

const ProtocolCard = ({ index, title, desc, svgGraphic }) => {
  return (
    <div className="protocol-card h-[100dvh] w-full flex items-center justify-center sticky top-0 absolute top-0 left-0">
      <div className="bg-ivory radius-sys p-10 md:p-16 shadow-2xl w-full max-w-4xl grid md:grid-cols-2 gap-12 items-center border border-slate/5">
        <div className="order-2 md:order-1">
          <span className="font-data text-champagne text-lg mb-6 block">0{index}</span>
          <h2 className="font-sans font-bold text-4xl md:text-5xl text-obsidian mb-6 tracking-tight">{title}</h2>
          <p className="text-slate/70 text-lg md:text-xl leading-relaxed">{desc}</p>
        </div>
        <div className="order-1 md:order-2 h-64 md:h-full bg-slate/5 rounded-[2rem] flex items-center justify-center relative overflow-hidden">
          {svgGraphic}
        </div>
      </div>
    </div>
  );
};

const Protocol = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.protocol-card');
      
      cards.forEach((card, i) => {
        if (i < cards.length - 1) {
          gsap.to(card, {
            scale: 0.9,
            opacity: 0.5,
            filter: 'blur(10px)',
            scrollTrigger: {
              trigger: cards[i + 1],
              start: 'top bottom',
              end: 'top top',
              scrub: true,
            }
          });
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" className="bg-white">
      <div className="py-24 text-center">
        <h2 className="font-drama italic text-5xl md:text-6xl text-obsidian">The Protocol</h2>
      </div>
      <div ref={containerRef} className="relative h-[300dvh]">
        <ProtocolCard 
          index={1} 
          title="Contact & Dispatch" 
          desc="Secure immediate priority response via our direct line. Operating daily from 8 AM to 8 PM, including weekends."
          svgGraphic={
            <svg className="w-32 h-32 text-obsidian animate-[spin_20s_linear_infinite]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
              <circle cx="12" cy="12" r="8" />
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
            </svg>
          }
        />
        <ProtocolCard 
          index={2} 
          title="On-Site Estimate" 
          desc="Transparent diagnostic breakdown before any work begins. No hidden fees, just clear solutions."
          svgGraphic={
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="grid grid-cols-6 gap-2 w-48 opacity-20">
                {[...Array(36)].map((_, i) => <div key={i} className="w-2 h-2 rounded-full bg-obsidian"></div>)}
              </div>
              <div className="absolute left-0 right-0 h-0.5 bg-champagne shadow-[0_0_10px_rgba(201,168,76,0.8)] animate-[scan_3s_ease-in-out_infinite_alternate]"></div>
            </div>
          }
        />
        <ProtocolCard 
          index={3} 
          title="Premium Resolution" 
          desc="Flawless execution backed by our satisfaction guarantee. From leak repairs to major emergencies."
          svgGraphic={
            <svg className="w-full h-32 px-8 text-obsidian" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path 
                d="M0 10 L20 10 L25 2 L35 18 L45 5 L55 15 L60 10 L100 10" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="0.5" 
                className="animate-[dash_3s_linear_infinite]" 
                strokeDasharray="100" 
                strokeDashoffset="100"
              />
            </svg>
          }
        />
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-obsidian pt-24 pb-12 px-8 md:px-16 rounded-t-[4rem] text-ivory/80 mt-[-4rem] relative z-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
        <div className="md:col-span-2">
          <div className="font-sans font-bold text-2xl tracking-tight text-ivory mb-4 flex items-center gap-2">
            <Droplet className="w-6 h-6 text-champagne" />
            The Plumbear
          </div>
          <p className="max-w-sm text-ivory/50">Precision plumbing for Winnipeg and surrounding areas. Fast response, guaranteed satisfaction.</p>
        </div>
        <div>
          <h4 className="font-data text-xs text-champagne uppercase tracking-widest mb-6">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="tel:1-833-686-2327" className="hover:text-champagne transition-colors">1-833-NUM-BEAR</a></li>
            <li><a href="mailto:hello@theplumbear.ca" className="hover:text-champagne transition-colors">hello@theplumbear.ca</a></li>
            <li>Daily: 8 AM – 8 PM</li>
          </ul>
        </div>
        <div>
          <h4 className="font-data text-xs text-champagne uppercase tracking-widest mb-6">Legal</h4>
          <ul className="space-y-4 text-sm">
            <li><a href="#" className="hover:text-champagne transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-champagne transition-colors">Terms of Service</a></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs text-ivory/40">&copy; {new Date().getFullYear()} The Plumbear. All rights reserved.</p>
        <div className="flex items-center gap-3 bg-ivory/5 px-4 py-2 rounded-full border border-ivory/10">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="font-data text-xs tracking-wider text-ivory/70">SYSTEM OPERATIONAL</span>
        </div>
      </div>
    </footer>
  );
};

const App = () => {
  return (
    <div className="bg-ivory text-obsidian min-h-screen font-sans">
      <Navbar />
      <Hero />
      <Features />
      <Philosophy />
      <Protocol />
      <Footer />
    </div>
  );
};

export default App;
