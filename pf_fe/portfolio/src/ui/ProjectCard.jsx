import React from 'react';
import { Github, ExternalLink, Star, GitFork } from 'lucide-react';

export const ProjectCard = ({ project }) => {
  const handleClick = () => {
    if (project.htmlUrl) {
      window.open(project.htmlUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div
      onClick={handleClick}
      className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 cursor-pointer transition-all duration-300 hover:border-[#87CEEB] hover:shadow-lg hover:shadow-[#87CEEB]/30 hover:-rotate-[10deg] hover:bg-[#87CEEB]/50"
    >
      <div className="flex items-start justify-between mb-4">
        <Github className="w-8 h-8 text-cyan-400 group-hover:text-[#87CEEB] transition-colors" />
        {project.htmlUrl && (
          <div className="text-gray-500 group-hover:text-[#87CEEB] transition-colors">
            <ExternalLink className="w-5 h-5" />
          </div>
        )}
      </div>
      
      <h3 className="text-xl font-semibold mb-2 text-gray-100 group-hover:text-[#87CEEB] transition-colors">
        {project.name || 'Project Name'}
      </h3>
      
      <p className="text-gray-400 text-sm mb-4 line-clamp-2 group-hover:text-gray-300 transition-colors">
        {project.description || 'An innovative project showcasing modern development practices'}
      </p>
      
      <div className="flex items-center space-x-4 text-sm text-gray-500 group-hover:text-gray-400 transition-colors">
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4" />
          <span>{project.stargazersCount || 0}</span>
        </div>
        <div className="flex items-center space-x-1">
          <GitFork className="w-4 h-4" />
          <span>{project.forksCount || 0}</span>
        </div>
        {project.language && (
          <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-xs group-hover:bg-[#87CEEB]/30 group-hover:text-[#87CEEB] transition-colors">
            {project.language}
          </span>
        )}
      </div>
    </div>
  );
};