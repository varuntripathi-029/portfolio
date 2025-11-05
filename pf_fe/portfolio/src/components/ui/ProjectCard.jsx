import React from 'react';
import { Github, ExternalLink, Star, GitFork } from 'lucide-react';

export const ProjectCard = ({ project }) => {
  return (
    <div className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-cyan-500/50 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
      <div className="flex items-start justify-between mb-4">
        <Github className="w-8 h-8 text-cyan-400" />
        {project.htmlUrl && (
          <a 
            href={project.htmlUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-500 group-hover:text-cyan-400 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
          </a>
        )}
      </div>
      
      <h3 className="text-xl font-semibold mb-2 text-gray-100">
        {project.name || 'Project Name'}
      </h3>
      
      <p className="text-gray-400 text-sm mb-4 line-clamp-2">
        {project.description || 'An innovative project showcasing modern development practices'}
      </p>
      
      <div className="flex items-center space-x-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <Star className="w-4 h-4" />
          <span>{project.stargazersCount || 0}</span>
        </div>
        <div className="flex items-center space-x-1">
          <GitFork className="w-4 h-4" />
          <span>{project.forksCount || 0}</span>
        </div>
        {project.language && (
          <span className="px-2 py-1 bg-cyan-500/20 text-cyan-400 rounded text-xs">
            {project.language}
          </span>
        )}
      </div>
    </div>
  );
};