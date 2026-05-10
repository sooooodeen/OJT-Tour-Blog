import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';

// ==========================================
// CONSTANTS & DATA 
// ==========================================
const itineraryData = [
  { day: 1, title: "Arrival & Heritage", location: "Manila City Tour", 
    images: [
      "/images/airport1.jpeg",
      "/images/airport2.jpg",
      "/images/rizal1.jpg",
      "/images/rizal2.jpg",
      "/images/intra1.jpg",
      "/images/intra2.jpg",
      "/images/intra3.jpg",
      "/images/intra4.jpg",
      "/images/fort.jpg",
      "/images/fort2.jpg",
      "/images/fort3.jpg",
      "/images/mnlCath.jpg",
      "/images/mnlCath2.jpg",
      "/images/MOA.jpg"
    ], 
    details: ["Arrival & DJM Dorm Check-in", "Intramuros City Exploration", "Rizal Shrine & Fort Santiago", "Rizal Park & Manila Cathedral", "Evening at SM Mall of Asia"], ref: "MNL-01" },
  { day: 2, title: "Industry Immersion", location: "Novaliches & Makati", 
    images: [
      "/images/day2.jpg",
      "/images/hytec.jpg",
      "/images/hytec2.jpg",
      "/images/hytec3.jpg",
      "/images/hytec4.jpg",
      "/images/open.jpg",
      "/images/open1.jpg",
      "/images/open2.jpg",
      "/images/open3.jpg",
      "/images/open4.jpg"
    ], 
    details: ["Morning: HYTEC Power Inc. operations", "Afternoon: OpenText PH Inc. tech visit"], ref: "NVA-02" },
  { day: 3, title: "Tech & Operations", location: "Pasig & Taguig", 
    images: [
      "/images/mmda1.jpg",
      "/images/mmda2.jpg",
      "/images/tp1.jpg",
      "/images/bgc1.jpg",
      "/images/bgc2.jpg"
    ], 
    details: ["MMDA Command Center (Traffic & Tech)", "Teleperformance PH Inc. (BPO Dynamics)", "Midnight walk: Bonifacio Global City (BGC)"], ref: "PSG-03" },
  { day: 4, title: "Creative Hubs", location: "Las Piñas & QC", 
    images: [
      "/images/topPeg1.jpg",
      "/images/topPeg2.jpg",
      "/images/topPeg3.jpg",
      "/images/micro.jpg",
      "/images/micro1.jpg",
      "/images/micro2.jpg",
      "/images/micro3.jpg"
    ], 
    details: ["Top Peg Animation Inc. (Creative Industry)", "Microsourcing PH Inc. (Libis, QC)"], ref: "LPQ-04" },
  { day: 5, title: "The Retreat", location: "Tagaytay Leisure", 
    images: [
      "/images/sklyRanch1.jpg",
      "/images/tagaytay1.jpg",
      "/images/tagaytay2.jpg",
      "/images/tagaytay3.jpg",
      "/images/peoplesPark.jpg",
      "/images/peoplesPark2.jpg"
    ], 
    details: ["Early travel to the South", "People's Park in the Sky", "Sky Ranch Tagaytay Thrills", "Evening Return to Manila"], ref: "TGY-05" },
  { day: 6, title: "Northern Highlands", location: "Baguio City Tour", 
    images: [
      "/images/straw.jpg",
      "/images/baguio1.jpg",
      "/images/baguio2.jpg",
      "/images/baguio3.jpg",
      "/images/pma.jpg",
      "/images/pma2.jpg",
      "/images/DSC_0905.jpeg"
    ], 
    details: ["1:00 AM Travel to the Summer Capital", "Strawberry Farm & Chinese Bell Church", "Philippine Military Academy (PMA)", "Mines View Park, Wright Park & The Mansion", "Night Market Shopping"], ref: "BGO-06" },
  { day: "7-8", title: "Conclusion", location: "Free Time & Departure", 
    images: [
      "/images/smNorth.jpg",
      "/images/departure.jpg",
      "/images/zambo.jpg"
    ], 
    details: ["Relaxation at Prince Plaza Hotel", "Travel Back to Manila / SM North EDSA", "Final departure from NAIA Terminal 3"], ref: "DPT-08" }
];

const fadeInUp = { hidden: { opacity: 0, y: 40 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
const blueprintDraw = { hidden: { pathLength: 0 }, visible: { pathLength: 1, transition: { duration: 2.5, ease: "easeInOut" } } };

// ==========================================
// COMPONENT 1: MINIMALIST BLUEPRINT LANDING
// ==========================================
function BlueprintLanding({ onEnter }) {
  const DraftMark = ({ top, left, right, bottom }) => (
    <div className="absolute w-4 h-4 text-zinc-900/10 pointer-events-none select-none" style={{ top, left, right, bottom }}>
      <div className="absolute top-1/2 left-0 w-4 h-px bg-current transform -translate-y-1/2" />
      <div className="absolute top-0 left-1/2 w-px h-4 bg-current transform -translate-x-1/2" />
    </div>
  );

  return (
    <motion.div 
      key="blueprint-landing"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100vh", transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-50 flex flex-col justify-center items-center bg-zinc-50 text-zinc-950 overflow-hidden font-['Montserrat',sans-serif] px-6"
    >
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#00000004_1px,transparent_1px),linear-gradient(to_bottom,#00000004_1px,transparent_1px)] bg-[size:32px_32px]" />
      <DraftMark top="40px" left="40px" /> <DraftMark top="40px" right="40px" />
      <DraftMark bottom="40px" left="40px" /> <DraftMark bottom="40px" right="40px" />

      <div className="absolute inset-0 z-0 pointer-events-none select-none opacity-10 md:opacity-20 flex justify-center items-center gap-10">
        <motion.svg width="300" height="300" viewBox="0 0 100 100" className="stroke-zinc-950 stroke-[0.5] fill-none" initial="hidden" animate="visible">
          <motion.path variants={blueprintDraw} d="M10,90 L10,60 L20,60 L20,70 L80,70 L80,60 L90,60 L90,90 Z" />
          <motion.rect variants={blueprintDraw} x="40" y="70" width="20" height="20" />
          <motion.path variants={blueprintDraw} d="M35,70 L40,55 L60,55 L65,70" />
          <motion.circle variants={blueprintDraw} cx="50" cy="50" r="1" />
        </motion.svg>
        <motion.svg width="300" height="300" viewBox="0 0 100 100" className="stroke-zinc-950 stroke-[0.5] fill-none" initial="hidden" animate="visible">
          <motion.rect variants={blueprintDraw} x="20" y="10" width="60" height="80" rx="2" />
          <motion.path variants={blueprintDraw} d="M25,20 L75,20 M25,28 L75,28 M25,36 L75,36 M25,44 L75,44 M25,52 L75,52 M25,60 L75,60 M25,68 L75,68" />
          <motion.path variants={blueprintDraw} d="M25,76 L35,76 M40,76 L50,76 M55,76 L65,76 M70,76 L75,76" />
          <motion.circle variants={blueprintDraw} cx="30" cy="24" r="0.5" className="fill-lime-400 stroke-none" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: 0.1 }}/>
        </motion.svg>
      </div>

      <div className="relative z-10 flex flex-col items-center text-center max-w-4xl pt-16">
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="font-mono text-zinc-950 text-xs md:text-sm tracking-[0.2em] mb-10 border border-zinc-950/20 px-3 py-1 rounded-sm bg-zinc-100">
          [ PROJECT 2026.04.14 : DEPLOY ]
        </motion.p>
        
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="font-sans text-6xl md:text-8xl leading-none font-bold mb-10 tracking-tighter">
          Manila<br/><span className="text-zinc-950/40">Educational</span><br/>Tour Journey
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="text-zinc-950/60 text-sm md:text-base leading-relaxed max-w-xl mb-16 px-4">
          Eight structural deployments bridging historical heritage and operational innovation. An expedition designed for data acquisition, industry analysis, and creative technology immersion across the Philippines.
        </motion.p>

        <motion.button 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}
          whileHover={{ backgroundColor: "#a3e635", color: "#020617", borderColor: "#a3e635" }}
          whileTap={{ scale: 0.98 }}
          onClick={onEnter}
          className="border border-zinc-950/20 px-10 py-4 rounded-sm flex items-center gap-3 transition-colors duration-200"
        >
          <span className="font-mono text-xs uppercase tracking-widest font-medium">Begin the Journey</span>
          <span className="font-sans text-xl relative top-[1px]">→</span>
        </motion.button>
      </div>
    </motion.div>
  );
}

// ==========================================
// COMPONENT 2: THE UNIQUE CYBER-EDITORIAL BROCHURE
// ==========================================
function TourBrochure() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  
  const [selectedDay, setSelectedDay] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Prevent scrolling when modal is open and reset image index
  useEffect(() => {
    if (selectedDay) {
      document.body.style.overflow = 'hidden';
      setCurrentImageIndex(0); // Reset to first image when opening a new modal
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedDay]);

  const handleNextImage = () => {
    if (selectedDay) {
      setCurrentImageIndex((prev) => (prev === selectedDay.images.length - 1 ? 0 : prev + 1));
    }
  };

  const handlePrevImage = () => {
    if (selectedDay) {
      setCurrentImageIndex((prev) => (prev === 0 ? selectedDay.images.length - 1 : prev - 1));
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.5 }}
      className="bg-[#050505] text-[#E0E0E0] font-sans selection:bg-lime-400 selection:text-black min-h-screen relative"
      ref={containerRef}
    >
      {/* 1. EDITORIAL HERO */}
      <section className="relative h-screen flex flex-col justify-between p-8 md:p-16 overflow-hidden">
        <motion.div style={{ y: yImage }} className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=2574" alt="Manila" className="w-full h-full object-cover opacity-30 grayscale mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505]/80" />
        </motion.div>

        <div className="relative z-10 w-full flex justify-between items-start font-mono text-xs text-lime-400 tracking-widest uppercase">
          <span>User: JOHN EITHAN D. APOLINARIO</span>
          <span className="text-right">Classification:<br/>OJT TOUR</span>
        </div>

        <div className="relative z-10 max-w-5xl">
          <motion.h1 initial="hidden" animate="visible" variants={fadeInUp} className="text-[12vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter text-white uppercase mb-6">
            Educational <br/> <span className="font-serif italic font-light text-zinc-500">Tour</span>
          </motion.h1>
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} transition={{ delay: 0.2 }} className="flex flex-col md:flex-row gap-8 md:gap-16 border-t border-white/20 pt-8">
            <p className="font-mono text-sm max-w-sm opacity-70">
              A detailed record spanning ancient walls to modern data centers. Bridging theory with physical infrastructure.
            </p>
            <div className="font-mono text-xs tracking-widest uppercase space-y-2 opacity-50">
              <p>Duration: 8 Days</p>
              <p>Nodes: 25+</p>
              <p>Status: Completed</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE DATA NODES */}
      <section className="py-24 px-8 md:px-16 max-w-7xl mx-auto">
        <div className="mb-16 flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-6 gap-4">
          <div>
            <h2 className="font-serif italic text-5xl md:text-7xl text-lime-400 leading-tight">Operational<br/>Nodes</h2>
            <p className="font-mono text-sm text-white/50 tracking-wide mt-4">Select a data packet to decrypt daily logs.</p>
          </div>
          <span className="font-mono text-xs text-white/30 uppercase tracking-widest border border-white/10 px-3 py-1">Interactive Grid</span>
        </div>

        {/* The Grid of Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {itineraryData.map((item) => (
            <motion.div 
              key={item.day}
              layoutId={`card-${item.day}`}
              onClick={() => setSelectedDay(item)}
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeInUp}
              className="p-6 border border-white/10 bg-white/[0.02] cursor-pointer group hover:bg-white/[0.05] transition-colors relative overflow-hidden"
            >
              <div className="flex justify-between items-start mb-12">
                <span className="font-mono text-lime-400 text-xs">DAY {item.day}</span>
                <span className="font-mono text-white/20 text-[10px] uppercase">{item.ref}</span>
              </div>
              <h3 className="text-2xl font-bold uppercase tracking-tight text-white group-hover:text-lime-400 transition-colors">{item.title}</h3>
              <p className="font-mono text-xs text-white/50 uppercase mt-2">{item.location}</p>
              
              <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity font-mono text-lime-400 text-xs">
                [ ACCESS ]
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* MODAL OVERLAY (The Popup) */}
      <AnimatePresence>
        {selectedDay && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-40 cursor-pointer"
            />
            
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 pointer-events-none">
              <motion.div 
                layoutId={`card-${selectedDay.day}`}
                className="bg-[#0A0A0A] border border-lime-400/50 w-full max-w-3xl max-h-[90vh] overflow-y-auto pointer-events-auto flex flex-col shadow-2xl shadow-lime-900/20"
              >
                {/* Modal Header */}
                <div className="sticky top-0 bg-[#0A0A0A]/90 backdrop-blur-md border-b border-white/10 p-6 flex justify-between items-center z-10">
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-lime-400 border border-lime-400/30 px-2 py-1 text-xs">DAY {selectedDay.day}</span>
                    <span className="font-mono text-white/40 text-xs tracking-widest uppercase">{selectedDay.ref}</span>
                  </div>
                  <button 
                    onClick={() => setSelectedDay(null)}
                    className="font-mono text-xs text-white/50 hover:text-lime-400 transition-colors uppercase tracking-widest border border-white/10 hover:border-lime-400 px-4 py-2"
                  >
                    [ Close ]
                  </button>
                </div>

                {/* Modal Body */}
                <div className="p-8 md:p-12">
                  <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter text-white mb-2">{selectedDay.title}</h3>
                  <p className="font-mono text-sm text-lime-400 uppercase tracking-widest mb-8">{selectedDay.location}</p>
                  
                  {/* TACTICAL MULTI-IMAGE VIEWER (FULL RESOLUTION / UNCROPPED) */}
                  <div className="mb-10 relative group border border-white/10 bg-[#050505] flex flex-col items-center justify-center min-h-[250px]">
                    {/* Tactical Overlays */}
                    <div className="absolute top-0 left-0 w-full h-full bg-lime-400/10 mix-blend-overlay pointer-events-none z-10 group-hover:opacity-0 transition-opacity duration-500" />
                    
                    {/* Telemetry Counter */}
                    <div className="absolute top-3 left-3 font-mono text-[10px] bg-black/80 text-lime-400 px-2 py-1 z-20 border border-lime-400/30 uppercase tracking-widest backdrop-blur-sm">
                      [ DATA_NODE: {currentImageIndex + 1} / {selectedDay.images.length} ]
                    </div>

                    {/* Navigation Controls */}
                    {selectedDay.images.length > 1 && (
                      <div className="absolute top-3 right-3 flex gap-2 z-20">
                        <button onClick={handlePrevImage} className="font-mono text-xs bg-black/80 text-lime-400 border border-lime-400/30 hover:bg-lime-400 hover:text-black transition-colors px-2 py-1">
                          [ &lt; ]
                        </button>
                        <button onClick={handleNextImage} className="font-mono text-xs bg-black/80 text-lime-400 border border-lime-400/30 hover:bg-lime-400 hover:text-black transition-colors px-2 py-1">
                          [ &gt; ]
                        </button>
                      </div>
                    )}
                    
                    {/* The Image Carousel - Changed to Object-Contain for Full Resolution Aspect Ratio */}
                    <div className="w-full relative flex justify-center items-center">
                      <AnimatePresence mode="wait">
                        <motion.img 
                          key={currentImageIndex}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          src={selectedDay.images[currentImageIndex]} 
                          className="w-full h-auto max-h-[60vh] object-contain grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 pb-2"
                        />
                      </AnimatePresence>
                    </div>

                    {/* Segmented Progress Bar */}
                    {selectedDay.images.length > 1 && (
                      <div className="w-full flex h-1 bg-white/10 absolute bottom-0 z-20">
                        {selectedDay.images.map((_, idx) => (
                          <div 
                            key={idx} 
                            className={`flex-1 h-full transition-colors duration-300 ${idx === currentImageIndex ? 'bg-lime-400' : 'bg-transparent border-r border-white/5 last:border-0'}`}
                          />
                        ))}
                      </div>
                    )}

                    {/* Blueprint framing corners */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-lime-400 z-20 pointer-events-none" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-lime-400 z-20 pointer-events-none" />
                  </div>

                  {/* Details List */}
                  <div className="space-y-6 border-l border-white/10 pl-6 md:pl-8">
                    {selectedDay.details.map((detail, i) => (
                      <motion.div 
                        initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 * i }}
                        key={i} 
                        className="font-mono text-sm md:text-base text-white/80 relative"
                      >
                        <span className="absolute -left-[31px] md:-left-[39px] top-1.5 w-2 h-2 bg-lime-400 rounded-none shadow-[0_0_10px_rgba(163,230,53,0.5)]" />
                        {detail}
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-16 pt-8 border-t border-white/10">
                    <p className="font-mono text-[10px] text-white/30 uppercase text-center">Log entry end. Tap outside or close to return to grid.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 text-center bg-[#020202]">
        <h2 className="font-serif italic text-2xl text-white/40 mb-4">End of Transmission</h2>
        <p className="font-mono text-[10px] text-white/20 uppercase tracking-[0.4em]">
          Educational Tour 2026 // System Offline
        </p>
      </footer>
    </motion.div>
  );
}

// ==========================================
// MAIN APP EXPORT
// ==========================================
export default function App() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <>
      <AnimatePresence mode="wait">
        {!hasEntered && <BlueprintLanding key="blueprint" onEnter={() => setHasEntered(true)} />}
      </AnimatePresence>
      {hasEntered && <TourBrochure key="brochure" />}
    </>
  );
}