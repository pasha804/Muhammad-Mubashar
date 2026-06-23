import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ArrowRight, Github, Youtube } from 'lucide-react';

const CardProject = ({ Img, Title, Description, Link: ProjectLink, Github: GithubLink, Youtube: YoutubeLink, id }) => {
  const handleLiveDemo = (e) => {
    if (!ProjectLink) {
      e.preventDefault();
      alert("Live demo link is not available");
    }
  };

  const handleDetails = (e) => {
    if (!id) {
      e.preventDefault();
      alert("Project details are not available");
    }
  };

  return (
    <div className="group relative w-full h-full">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900/90 to-slate-800/90 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-500 hover:shadow-[#00d4ff]/10 hover:border-[#00d4ff]/20 h-full flex flex-col">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#00d4ff]/5 via-[#7b2ff7]/5 to-[#ff6b35]/5 opacity-50 group-hover:opacity-80 transition-opacity duration-300"></div>

        <div className="relative p-5 z-10 flex flex-col flex-1">
          {/* Project Image */}
          <div className="relative overflow-hidden rounded-xl mb-4">
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <img
              src={Img}
              alt={Title}
              className="w-full h-48 object-cover transform group-hover:scale-110 transition-transform duration-700"
            />
            {/* Hover overlay buttons on image */}
            <div className="absolute inset-0 z-20 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-all duration-300">
              {YoutubeLink && (
                <a
                  href={YoutubeLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-600/90 text-white text-xs font-medium hover:bg-red-500 transition-colors backdrop-blur-sm"
                >
                  <Youtube className="w-3.5 h-3.5" /> Demo
                </a>
              )}
              {GithubLink && (
                <a
                  href={GithubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800/90 text-white text-xs font-medium hover:bg-gray-700 transition-colors backdrop-blur-sm"
                >
                  <Github className="w-3.5 h-3.5" /> Code
                </a>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col flex-1 space-y-3">
            <h3 className="text-xl font-semibold bg-gradient-to-r from-[#00d4ff] via-white to-[#7b2ff7] bg-clip-text text-transparent">
              {Title}
            </h3>

            <p className="text-gray-300/80 text-sm leading-relaxed line-clamp-2 flex-1">
              {Description}
            </p>

            {/* Action Row */}
            <div className="pt-3 border-t border-white/5 flex items-center justify-between gap-2 flex-wrap">
              {/* Left side: Live Demo + GitHub */}
              <div className="flex items-center gap-3">
                {ProjectLink ? (
                  <a
                    href={ProjectLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleLiveDemo}
                    className="inline-flex items-center gap-1.5 text-[#00d4ff] hover:text-white text-xs font-medium transition-colors duration-200 group/link"
                  >
                    <ExternalLink className="w-3.5 h-3.5 group-hover/link:rotate-45 transition-transform duration-200" />
                    Live Demo
                  </a>
                ) : (
                  <span className="text-gray-600 text-xs">No Demo</span>
                )}

                {GithubLink && (
                  <a
                    href={GithubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#ff6b35] hover:text-white text-xs font-medium transition-colors duration-200 group/gh"
                  >
                    <Github className="w-3.5 h-3.5 group-hover/gh:scale-110 transition-transform duration-200" />
                    GitHub
                  </a>
                )}

                {YoutubeLink && (
                  <a
                    href={YoutubeLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 text-xs font-medium transition-colors duration-200 group/yt"
                  >
                    <Youtube className="w-3.5 h-3.5 group-hover/yt:scale-110 transition-transform duration-200" />
                    Video
                  </a>
                )}
              </div>

              {/* Right side: Details */}
              {id ? (
                <Link
                  to={`/project/${id}`}
                  onClick={handleDetails}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#7b2ff7]/10 hover:bg-[#7b2ff7]/20 text-[#7b2ff7] hover:text-white border border-[#7b2ff7]/20 hover:border-[#7b2ff7]/50 transition-all duration-200 text-xs font-medium"
                >
                  Details
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <span className="text-gray-600 text-xs">N/A</span>
              )}
            </div>
          </div>

          {/* Corner glow effect on hover */}
          <div className="absolute inset-0 border border-[#00d4ff]/0 group-hover:border-[#00d4ff]/20 rounded-2xl transition-colors duration-500 pointer-events-none"></div>
        </div>
      </div>
    </div>
  );
};

export default CardProject;