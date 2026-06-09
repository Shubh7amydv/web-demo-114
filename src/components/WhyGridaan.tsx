import { Trophy, Compass, Star, Server, Milestone } from 'lucide-react';
import { CAPABILITIES, TIMELINE } from '../data';

interface WhyGridaanProps {
  showPartA?: boolean;
  showPartB?: boolean;
  showPartC?: boolean;
}

export default function WhyGridaan({ 
  showPartA = true, 
  showPartB = true, 
  showPartC = true 
}: WhyGridaanProps = {}) {
  return (
    <div id="story">
      
      {/* ========================================================
          PART A: THE STORY BANNER (Full-themed Red Section)
          ======================================================== */}
      {showPartA && (
        <section 
          className="relative py-20 lg:py-24 px-6 lg:px-[56px] text-white overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #e63030 0%, #b91c1c 100%)'
          }}
        >
          {/* Subtle dot overlay pattern */}
          <div 
            className="absolute inset-0 pointer-events-none opacity-40" 
            style={{
              backgroundImage: 'radial-gradient(rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '24px 24px'
            }}
          />

          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Text Column */}
            <div className="lg:col-span-7 space-y-4" id="story-banner-text">
              <span className="font-sans font-bold text-[11px] tracking-[2.5px] uppercase text-white/80">
                CRAFTING INDIAN SYSTEM INTELLIGENCE
              </span>
              <h2 className="font-display font-bold text-[38px] sm:text-[48px] text-white leading-[1.18] tracking-[-0.4px] select-none">
                Over a Decade of Empowering <span className="font-black italic text-white/90">Indian</span> Educational Progress
              </h2>
              <p className="font-sans font-normal text-[15px] sm:text-[16.5px] leading-relaxed text-white/80 max-w-2xl">
                Founded under Ahmedabad trust regulations, Gridaan set out with a simple goal: replacing manual record-keeping stacks with secure, simple digital interfaces. Today, we assist schools in securing operations, improving communication, and modernizing public branding.
              </p>
            </div>

            {/* Right Achievement Grid */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-4" id="story-banner-tiles">
              
              <div 
                className="bg-white/12 border border-white/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center transition-all hover:bg-white/18 select-none"
                style={{ backdropFilter: 'blur(8px)' }}
              >
                <Trophy className="w-6 h-6 text-white opacity-80 mb-2" />
                <div className="flex items-baseline">
                  <span className="font-display font-black text-3xl">500</span>
                  <span className="font-display font-semibold text-lg text-white/75 ml-0.5">+</span>
                </div>
                <p className="font-sans font-medium text-[10px] sm:text-[11px] text-white/60 uppercase tracking-wider mt-1.5">
                  institutes
                </p>
              </div>

              <div 
                className="bg-white/12 border border-white/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center transition-all hover:bg-white/18 select-none"
                style={{ backdropFilter: 'blur(8px)' }}
            >
              <Compass className="w-6 h-6 text-white opacity-80 mb-2" />
              <div className="flex items-baseline">
                <span className="font-display font-black text-3xl">15</span>
                <span className="font-display font-semibold text-lg text-white/75 ml-0.5">Lakh</span>
              </div>
              <p className="font-sans font-medium text-[10px] sm:text-[11px] text-white/60 uppercase tracking-wider mt-1.5">
                Students
              </p>
            </div>

            <div 
              className="bg-white/12 border border-white/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center transition-all hover:bg-white/18 select-none"
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <Star className="w-6 h-6 text-white opacity-80 mb-2" />
              <div className="flex items-baseline">
                <span className="font-display font-black text-3xl">12</span>
                <span className="font-display font-semibold text-lg text-white/75 ml-0.5">Yrs</span>
              </div>
              <p className="font-sans font-medium text-[10px] sm:text-[11px] text-white/60 uppercase tracking-wider mt-1.5">
                Experience
              </p>
            </div>

            <div 
              className="bg-white/12 border border-white/20 p-5 rounded-2xl flex flex-col items-center justify-center text-center transition-all hover:bg-white/18 select-none"
              style={{ backdropFilter: 'blur(8px)' }}
            >
              <Server className="w-6 h-6 text-white opacity-80 mb-2" />
              <div className="flex items-baseline">
                <span className="font-display font-black text-3xl">99.9</span>
                <span className="font-display font-semibold text-lg text-white/75 ml-0.5">%</span>
              </div>
              <p className="font-sans font-medium text-[10px] sm:text-[11px] text-white/60 uppercase tracking-wider mt-1.5">
                Uptime SLA
              </p>
            </div>

          </div>

        </div>
      </section>
      )}

      {/* ========================================================
          PART B: OUR MISSION (Light Section with orange accents)
          ======================================================== */}
      {showPartB && (
        <section className="bg-white py-20 lg:py-24 px-6 lg:px-[56px]">
          <div className="max-w-7xl mx-auto w-full">
            
            <div className="flex flex-col items-center text-center mb-16 select-none" id="mission-heading">
              <p className="font-sans font-medium text-[11px] tracking-[2.5px] uppercase text-[#ff6a00] mb-3">
                PRODUCT PHILOSOPHY
              </p>
              <h3 className="font-display font-semibold text-[30px] sm:text-[36px] text-[#1a2a4a] tracking-[-0.1px] leading-[1.35]">
                Operational Metrics <span className="text-brand-red font-bold">Designed</span> for Zero-Friction
              </h3>
              <div className="w-12 h-0.5 bg-brand-red mt-5 rounded-full" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="capabilities-cards-list">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.id}
                  className="bg-bg-offwhite border border-gray-100 rounded-[16px] p-8 flex flex-col justify-between transition-all duration-300 hover:border-brand-red group shadow-[0_4px_24px_rgba(230,48,48,0.01)] hover:shadow-md"
                >
                  <div>
                    <div className="flex items-baseline mb-4">
                      {/* Number is red, Suffix is orange per specification */}
                      <span className="font-display font-extrabold text-[44px] text-brand-red tracking-tight leading-none">
                        {cap.num}
                      </span>
                      <span className="font-display font-bold text-[28px] text-brand-orange ml-0.5">
                        {cap.suffix}
                      </span>
                    </div>
                    
                    {/* Label: Upper, bold, spaced */}
                    <h4 className="font-sans font-bold text-[11px] text-slate-500 tracking-[1.5px] uppercase mb-3.5 group-hover:text-brand-red transition-colors">
                      {cap.label}
                    </h4>
                  </div>

                  <p className="font-sans font-normal text-gray-600 text-[13.5px] leading-relaxed">
                    {cap.text}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>
      )}

      {/* ========================================================
          PART C: TIMELINE MILESTONES (Off-white Section)
          ======================================================== */}
      {showPartC && (
        <section className="bg-bg-offwhite py-20 lg:py-24 px-6 lg:px-[56px] relative">
          <div className="max-w-4xl mx-auto w-full">
            
            <div className="flex flex-col items-center text-center mb-16 select-none" id="timeline-heading">
              <Milestone className="w-10 h-10 text-brand-red opacity-80 mb-3" />
              <p className="font-sans font-medium text-[11px] tracking-[2.5px] uppercase text-[#1563c7] mb-3">
                HISTORIC PROGRESSION
              </p>
              <h3 className="font-display font-medium text-[30px] sm:text-[36px] text-[#1a2a4a] tracking-[0px] leading-[1.45]">
                A Decade of Development R&D
                <span className="block font-sans font-normal text-[16px] text-[#6b7280] mt-2 tracking-[0px]">2014 — Present</span>
              </h3>
            </div>

            {/* Timeline Tree Line */}
            <div className="relative border-l-2 border-gray-200 ml-4 md:ml-0 md:left-1/2 md:-translate-x-1/2 space-y-12 pb-6" id="story-time-line">
              
              {TIMELINE.map((evt, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div 
                    key={evt.year}
                    className="relative flex flex-col md:flex-row md:items-center justify-between"
                  >
                    {/* Timeline point circle indicator */}
                    <div 
                      className={`absolute left-[-22px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 transition-transform hover:scale-105 border-2 ${
                        evt.isCurrent 
                          ? 'bg-brand-red border-brand-red text-white font-extrabold' 
                          : 'bg-white border-brand-red text-brand-red font-bold'
                      } font-display text-[12px] shadow-md`}
                    >
                      {evt.year}
                    </div>

                    {/* Left alignment box */}
                    <div className={`w-full md:w-[45%] pl-8 md:pl-0 ${isEven ? 'md:text-right md:order-1' : 'md:order-2 hidden md:block opacity-0 pointer-events-none'}`}>
                      {isEven && (
                        <div 
                          className="bg-white border-l-3 border-brand-red rounded-xl p-5 shadow-[0_4px_20px_rgba(230,48,48,0.02)] transition-shadow hover:shadow-md"
                          style={{ borderLeftColor: '#e63030' }}
                        >
                          <span className="font-mono text-[10px] font-extrabold tracking-widest text-brand-red block mb-1">
                            MILESTONE • {evt.year}
                          </span>
                          <h4 className="font-display font-bold text-[#1a1a1a] text-[15.5px] leading-snug mb-1">
                            {evt.title}
                          </h4>
                          <p className="font-sans font-normal text-gray-500 text-[12.5px] leading-relaxed">
                            {evt.description}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Right alignment box */}
                    <div className={`w-full md:w-[45%] pl-8 md:pl-0 ${!isEven ? 'md:order-2' : 'md:order-1 hidden md:block opacity-0 pointer-events-none'}`}>
                      {!isEven && (
                        <div 
                          className="bg-white border-l-3 border-brand-red rounded-xl p-5 shadow-[0_4px_20px_rgba(230,48,48,0.02)] transition-shadow hover:shadow-md"
                          style={{ borderLeftColor: '#e63030' }}
                        >
                          <span className="font-mono text-[10px] font-extrabold tracking-widest text-brand-red block mb-1">
                            MILESTONE • {evt.year}
                          </span>
                          <h4 className="font-display font-bold text-[#1a1a1a] text-[15.5px] leading-snug mb-1">
                            {evt.title}
                          </h4>
                          <p className="font-sans font-normal text-gray-500 text-[12.5px] leading-relaxed">
                            {evt.description}
                          </p>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}

            </div>

          </div>
        </section>
      )}

    </div>
  );
}
