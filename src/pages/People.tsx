import { useState } from "react";
import { PageTransition } from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GraduationCap, Building2, TrendingUp, Users } from "lucide-react";

const advisors = [
  {
    name: "Jamie Silverstein",
    role: "Founding Strategic Advisor",
    photo: "/advisors/jamie-silverstein.jpg",
    headline: "Entrepreneur | Strategic Investor | Advisor, 355Capital",
    bio: "Jamie Silverstein is an accomplished entrepreneur, strategic investor and advisor with extensive experience building businesses, cultivating investment partnerships and developing influential relationships across the private sector and Washington, D.C.\n\nAs the founder of Page Four Media, Jamie built a successful media investment and strategic marketing company distinguished by its innovative, research-driven approach and longstanding relationships with leading media organizations and prominent consumer brands. Beyond her entrepreneurial accomplishments, she has assumed leadership and strategic advisory roles within investment partnerships, leveraging her business expertise and extensive network to identify opportunities, foster collaboration and accelerate growth.\n\nJamie has cultivated meaningful relationships with lawmakers on Capitol Hill, foreign policy experts and national security leaders. Her engagement with organizations dedicated to U.S. foreign policy, national security and the U.S.–Israel strategic alliance uniquely positions her to bridge the worlds of private capital, technological innovation and public policy.\n\nFor Jamie, her involvement with 355Capital represents far more than an investment opportunity. It is the convergence of her professional accomplishments and deeply personal commitment to Israel, its security and its continued leadership in technological innovation. She believes that investing in technologies that strengthen the security of Israel, the United States and their allies is both a compelling investment opportunity and a meaningful responsibility, with the potential to deliver lasting economic and geopolitical impact.",
  },
  {
    name: "John W. Spencer",
    role: "Senior Strategic Advisor for Defense and National Security",
    photo: "/advisors/john-spencer.jpg",
    bio: "John W. Spencer is a retired United States Army officer, researcher of urban warfare, and author. He currently serves as the chair of urban warfare studies at the Modern War Institute, codirector of the Urban Warfare Project, and host of the Urban Warfare Project Podcast at West Point. He is a founding member of the International Working Group on Subterranean Warfare.",
  },
  {
    name: "Jacob Nagel",
    role: "Senior Advisor, National Security & Defense Strategy",
    photo: "/advisors/jacob-nagel.jpg",
    bio: "Advises on national security, defense strategy, military research and development, and U.S.-Israel strategic cooperation. Former acting Israeli National Security Advisor and Brigadier General (Res.) with 40+ years across the IDF, Ministry of Defense and Prime Minister\u2019s Office. Led negotiations for the $38 billion U.S.-Israel military aid agreement and headed the committee behind Iron Dome. Visiting Professor at the Technion and fellow at FDD.",
  },
  {
    name: "Mark Montgomery",
    role: "Advisor, Cybersecurity & National Security",
    photo: "/advisors/mark-montgomery.jpg",
    bio: "Rear Admiral Mark Montgomery is a retired United States Navy officer and a leading expert in cybersecurity and national security. He previously served as Commander of Carrier Strike Group Five and Director of Operations at U.S. Pacific Command. He also served as Executive Director of the U.S. Cyberspace Solarium Commission, established by Congress to develop a comprehensive national cybersecurity strategy.",
  },
] as const;

function AdvisorCards() {
  const [openName, setOpenName] = useState<string | null>(null);

  return (
    <div
      className={`grid grid-cols-1 gap-6 ${
        openName ? "lg:grid-cols-[minmax(0,1fr)_340px] lg:grid-rows-3" : "md:grid-cols-2 lg:grid-cols-4"
      }`}
    >
      {advisors.map((a) => {
        const headline = "headline" in a ? a.headline : undefined;
        const isOpen = openName === a.name;
        const isAside = openName !== null && !isOpen;

        return (
          <div
            key={a.name}
            className={`rounded-2xl border bg-zinc-900/40 p-8 lg:p-6 ${
              openName
                ? `flex flex-col gap-6 ${isOpen ? "border-primary/40 lg:order-first lg:row-span-3 lg:p-10" : "border-zinc-800 lg:col-start-2 lg:justify-center"}`
                : "row-span-2 grid grid-rows-subgrid border-zinc-800"
            }`}
          >
            <div className={`flex items-center gap-4 ${openName ? "" : "md:flex-col md:items-start"}`}>
              <img src={a.photo} alt={a.name} loading="lazy" className="w-20 h-20 rounded-full object-cover shrink-0" />
              <div>
                <h3 className="text-xl lg:text-lg xl:text-xl font-bold text-zinc-100 mb-1">{a.name}</h3>
                <p className={`text-sm text-zinc-400 leading-snug ${openName ? "" : "md:min-h-[3.6rem]"}`}>{a.role}</p>
              </div>
            </div>

            <div className={isAside ? "lg:hidden" : ""}>
              {isOpen && headline && <p className="text-sm font-medium text-zinc-100 mb-3">{headline}</p>}
              <p className={`text-base text-zinc-300 leading-relaxed whitespace-pre-line ${headline && !isOpen ? "line-clamp-[10]" : ""}`}>
                {a.bio}
              </p>
              {headline && (
                <button
                  type="button"
                  onClick={() => setOpenName(isOpen ? null : a.name)}
                  aria-expanded={isOpen}
                  className="mt-3 text-sm font-medium text-primary hover:underline"
                >
                  {isOpen ? "See less" : "See more"}
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function People() {
  return (
    <PageTransition>
      <div className="min-h-screen bg-background text-foreground selection:bg-primary/30">
        <Navbar />
        
        <main className="pt-32 pb-24">
          <section className="max-w-7xl mx-auto px-6 mb-24">
            <p className="font-mono-data text-primary mb-4 tracking-widest uppercase text-sm">/People</p>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-zinc-100">
              People
            </h1>
            <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed">
              The partners behind 355 Capital, with decades of combined experience across early-stage venture capital and global institutional finance.
            </p>
          </section>

          <section className="max-w-7xl mx-auto px-6 space-y-24 mb-24">
            
            {/* Florian Seroussi */}
            <div className="flex flex-col lg:flex-row gap-12 items-start">
              <div className="w-full lg:w-1/3 shrink-0">
                <div className="aspect-[4/5] rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                  <img 
                    src="/florian.jpg" 
                    alt="Florian Seroussi" 
                    className="w-full h-full object-cover object-[center_18%]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-md border border-zinc-800 p-4 rounded-xl">
                    <h2 className="text-2xl font-bold text-zinc-100">Florian Seroussi</h2>
                    <p className="text-primary text-sm font-mono-data uppercase mt-1">Managing General Partner</p>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-2/3 space-y-8 lg:pt-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-8 border-b border-zinc-800">
                  <div>
                     <p className="text-3xl font-bold text-zinc-100 font-mono-data">15+</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Years Exp</p>
                  </div>
                  <div>
                     <p className="text-3xl font-bold text-zinc-100 font-mono-data">45+</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Investments</p>
                  </div>
                  <div>
                     <p className="text-3xl font-bold text-primary font-mono-data">10</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Core Themes</p>
                  </div>
                  <div>
                     <p className="text-3xl font-bold text-zinc-100 font-mono-data">26+</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Partial / Total Exits</p>
                  </div>
                </div>
                
                <div className="prose prose-invert prose-zinc max-w-none text-zinc-300">
                  <p>
                    Florian Seroussi is a Managing General Partner and Co-Founder at 355 Capital with a global investing and advisory track record. Known for writing the <strong className="text-primary font-medium">"First Check"</strong>, he has uniquely identified 10 unicorns at pre-seed and seed stages.
                  </p>
                  <p>
                    He has invested in over 45 tech startups, including Producteev (sold to Jive), Weebly (sold to Square), Yubo, Sandbox (sold to Animoca), Gorgias, AfterSchool, Open Garden, and Shade.io. Prior to joining 355 Capital, Florian co-founded One More Company Group, Evercontact, and Global Roaming (IPO'd in 2006).
                  </p>
                  <p>
                    Florian is an active voice in the ecosystem, contributing frequently to BFM TV, NYT, Forbes, Cheddar TV, and VentureBeat. He guides 355's strategy with a deep understanding of market dynamics across the internet and a personal passion to solve information overload.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span>MIAGE (Univ Paris XII), BA Econ (BU), MBA (Ben-Gurion)</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
                    <Users className="w-4 h-4 text-primary" />
                    <span>Serial Entrepreneur</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bernard Kalfon */}
            <div className="flex flex-col lg:flex-row-reverse gap-12 items-start">
              <div className="w-full lg:w-1/3 shrink-0">
                <div className="aspect-[4/5] rounded-2xl bg-zinc-900 border border-zinc-800 overflow-hidden relative group">
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay" />
                  <img 
                    src="/bernard.jpg" 
                    alt="Bernard Kalfon" 
                    className="w-full h-full object-cover object-[center_20%]"
                  />
                  <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/90 backdrop-blur-md border border-zinc-800 p-4 rounded-xl">
                    <h2 className="text-2xl font-bold text-zinc-100">Bernard Kalfon</h2>
                    <p className="text-primary text-sm font-mono-data uppercase mt-1">Managing General Partner</p>
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-2/3 space-y-8 lg:pt-8">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pb-8 border-b border-zinc-800">
                  <div>
                     <p className="text-3xl font-bold text-zinc-100 font-mono-data">30</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Years Exp</p>
                  </div>
                  <div>
                     <p className="text-3xl font-bold text-zinc-100 font-mono-data">$10B+</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">AUM Managed</p>
                  </div>
                  <div>
                     <p className="text-3xl font-bold text-primary font-mono-data">3</p>
                     <p className="text-sm text-zinc-500 uppercase font-mono-data mt-1">Top Banks</p>
                  </div>
                </div>
                
                <div className="prose prose-invert prose-zinc max-w-none text-zinc-300">
                  <p>
                    Bernard Kalfon is a Managing General Partner and Co-Founder at 355 Capital with a global investing track record spanning three decades. He began his career in 1995 in London, working for top investment banks including Salomon Brothers and Citibank as a Proprietary Trader.
                  </p>
                  <p>
                    In 2000, Bernard joined Société Générale Asset Management to help launch their hedge fund activities, reaching $10 Billion AUM by 2009. Following this success, he co-founded Nexar Capital Group, an alternative asset management company that was successfully acquired by Union Bancaire Privée in 2012 (at $3 Billion AUM).
                  </p>
                  <p>
                    Beyond institutional finance, Bernard is a recognized financial advisor and active investor across various sectors, including Med-Tech, Finance, Insurance, Real Estate, and Renewable Energies.
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-4">
                  <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
                    <Building2 className="w-4 h-4 text-primary" />
                    <span>Salomon Brothers, Citibank, SocGen</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span>Alternative Asset Management</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-zinc-400 bg-zinc-900 border border-zinc-800 px-3 py-1.5 rounded-full">
                    <GraduationCap className="w-4 h-4 text-primary" />
                    <span>Math & Econ, La Sorbonne</span>
                  </div>
                </div>
              </div>
            </div>

          </section>

          <section className="max-w-[1500px] mx-auto px-6 mb-24">
            <div className="flex items-center gap-4 mb-8">
              <h2 className="text-sm font-mono-data uppercase tracking-widest text-zinc-400">Senior Advisors</h2>
              <div className="h-px flex-1 bg-zinc-800" />
            </div>
            <AdvisorCards />
          </section>
        </main>
        <Footer />
      </div>
    </PageTransition>
  );
}
