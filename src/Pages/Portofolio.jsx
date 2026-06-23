import React, { useEffect, useState, useCallback } from "react";
import CardProject from "../components/CardProject";
import TechStackIcon from "../components/TechStackIcon";
import AOS from "aos";
import "aos/dist/aos.css";
import Certificate from "../components/Certificate";
import { Code, Award, Boxes } from "lucide-react";

import { projects as LOCAL_PROJECTS, certificates as LOCAL_CERTIFICATES, techStacks } from "../data/portfolio";

// Custom Tab Component (no SwipeableViews / MUI AppBar needed)
const TabButton = ({ active, onClick, icon: Icon, label }) => (
  <button
    onClick={onClick}
    className={`flex flex-col items-center gap-1 px-2 py-3 sm:px-6 sm:py-4 rounded-xl font-medium sm:font-semibold text-xs sm:text-base transition-all duration-300 flex-1 min-w-[80px] sm:min-w-[120px] ${
      active
        ? "bg-gradient-to-br from-[#00d4ff]/20 via-[#7b2ff7]/20 to-[#ff6b35]/10 text-white border border-[#00d4ff]/30 shadow-lg shadow-[#7b2ff7]/10"
        : "text-gray-400 hover:text-white hover:bg-white/5"
    }`}
  >
    <Icon className={`w-4 h-4 sm:w-5 sm:h-5 transition-all duration-300 ${active ? "text-[#00d4ff]" : ""}`} />
    {label}
  </button>
);

const ToggleButton = ({ onClick, isShowingMore }) => (
  <button
    onClick={onClick}
    className="px-3 py-1.5 text-slate-300 hover:text-white text-sm font-medium transition-all duration-300 flex items-center gap-2 bg-white/5 hover:bg-white/10 rounded-md border border-white/10 hover:border-[#00d4ff]/40 backdrop-blur-sm group relative overflow-hidden"
  >
    <span className="relative z-10 flex items-center gap-2">
      {isShowingMore ? "See Less" : "See More"}
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
        className={`transition-transform duration-300 ${isShowingMore ? "group-hover:-translate-y-0.5" : "group-hover:translate-y-0.5"}`}>
        <polyline points={isShowingMore ? "18 15 12 9 6 15" : "6 9 12 15 18 9"}></polyline>
      </svg>
    </span>
    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00d4ff]/50 transition-all duration-300 group-hover:w-full"></span>
  </button>
);

export default function PortfolioTabs() {
  const [activeTab, setActiveTab] = useState(0);
  const [projects] = useState(LOCAL_PROJECTS);
  const [certificates] = useState(LOCAL_CERTIFICATES);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const [showAllCertificates, setShowAllCertificates] = useState(false);
  const isMobile = window.innerWidth < 768;
  const initialItems = isMobile ? 4 : 6;

  useEffect(() => {
    AOS.init({ once: false });
    // Cache for About stats
    localStorage.setItem("projects", JSON.stringify(projects));
    localStorage.setItem("certificates", JSON.stringify(certificates));
  }, [projects, certificates]);

  const toggleShowMore = useCallback((type) => {
    if (type === 'projects') setShowAllProjects(prev => !prev);
    else setShowAllCertificates(prev => !prev);
  }, []);

  const displayedProjects = showAllProjects ? projects : projects.slice(0, initialItems);
  const displayedCertificates = showAllCertificates ? certificates : certificates.slice(0, initialItems);

  return (
    <div className="md:px-[10%] px-[5%] w-full bg-[#030014] overflow-hidden pb-20" id="Portofolio">
      {/* Header */}
      <div className="text-center pb-10" data-aos="fade-up" data-aos-duration="1000">
        <h2 className="inline-block text-3xl md:text-5xl font-bold text-center mx-auto text-transparent bg-clip-text bg-gradient-to-r from-[#00d4ff] via-[#7b2ff7] to-[#ff6b35]">
          Portfolio Showcase
        </h2>
        <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base mt-2">
          Explore my journey through projects, certifications, and technical expertise.
          Each section represents a milestone in my continuous learning path.
        </p>
      </div>

      {/* Tab Nav */}
      <div className="flex justify-center mb-8 md:mb-12">
        <div className="flex flex-row sm:flex-nowrap justify-start sm:justify-center gap-2 sm:gap-4 p-2 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl w-full max-w-2xl overflow-x-auto scrollbar-hide">
          <TabButton active={activeTab === 0} onClick={() => setActiveTab(0)} icon={Code} label="Projects" />
          <TabButton active={activeTab === 1} onClick={() => setActiveTab(1)} icon={Award} label="Certificates" />
          <TabButton active={activeTab === 2} onClick={() => setActiveTab(2)} icon={Boxes} label="Tech Stack" />
        </div>
      </div>

      {/* Projects Tab */}
      {activeTab === 0 && (
        <div>
          <div className="container mx-auto flex justify-center items-center overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 w-full">
              {displayedProjects.map((project, index) => (
                <div
                  key={project.id || index}
                  data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                  data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                >
                  <CardProject
                    Img={project.Img}
                    Title={project.Title}
                    Description={project.Description}
                    Link={project.Link}
                    Github={project.Github}
                    Youtube={project.Youtube}
                    id={project.id}
                  />
                </div>
              ))}
            </div>
          </div>
          {projects.length > initialItems && (
            <div className="mt-6 w-full flex justify-start">
              <ToggleButton onClick={() => toggleShowMore('projects')} isShowingMore={showAllProjects} />
            </div>
          )}
        </div>
      )}

      {/* Certificates Tab */}
      {activeTab === 1 && (
        <div>
          <div className="container mx-auto flex justify-center items-center overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-3 md:gap-5 gap-4 w-full">
              {displayedCertificates.map((certificate, index) => (
                <div
                  key={index}
                  data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                  data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
                >
                  <Certificate ImgSertif={certificate.Img} />
                </div>
              ))}
            </div>
          </div>
          {certificates.length > initialItems && (
            <div className="mt-6 w-full flex justify-start">
              <ToggleButton onClick={() => toggleShowMore('certificates')} isShowingMore={showAllCertificates} />
            </div>
          )}
        </div>
      )}

      {/* Tech Stack Tab */}
      {activeTab === 2 && (
        <div className="container mx-auto flex justify-center items-center overflow-hidden pb-[5%]">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 lg:gap-8 gap-5">
            {techStacks.map((stack, index) => (
              <div
                key={index}
                data-aos={index % 3 === 0 ? "fade-up-right" : index % 3 === 1 ? "fade-up" : "fade-up-left"}
                data-aos-duration={index % 3 === 0 ? "1000" : index % 3 === 1 ? "1200" : "1000"}
              >
                <TechStackIcon TechStackIcon={stack.icon} Language={stack.language} />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}