import React from 'react';
import { Briefcase } from 'lucide-react';
import { ProjectCard } from '../ui/ProjectCard';
import { useProjects } from '../../hooks/useProjects';

export const Projects = () => {
  const { projects, loading, error } = useProjects();

  return (
    <section id="projects" className="min-h-screen py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Briefcase className="w-8 h-8 text-cyan-400" />
            <h2 className="text-4xl md:text-5xl font-bold">Projects</h2>
          </div>
          <p className="text-gray-400 text-lg">
            {' '}
            <a 
              href="https://github.com/varuntripathi-029?tab=repositories" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-cyan-400 hover:text-cyan-300 underline transition-colors"
            >
              My GitHub Repositories
            </a>
            {' '}
          </p>
        </div>

        {loading && (
          <div className="text-center text-gray-400">Loading projects...</div>
        )}

        {error && (
          <div className="text-center text-red-400">Error loading projects</div>
        )}

        {!loading && !error && projects.length === 0 && (
          <div className="text-center text-gray-400">No projects found</div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};