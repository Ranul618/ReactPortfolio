import React from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { useAuthContext } from '../components/AuthProvider';
import { Projects } from '../components/Projects';

export function ProjectsPage() {
  const { portfolioData, updatePortfolioData } = usePortfolio();
  const { authState } = useAuthContext();

  const updateProjects = (projects: typeof portfolioData.projects) => {
    updatePortfolioData({ ...portfolioData, projects });
  };

  return (
    <div className="pt-16">
      {/* Projects Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-white mb-8 bg-gradient-to-r from-blue-400 via-purple-500 to-blue-600 bg-clip-text text-transparent">
            My Projects
          </h1>
          <p className="text-xl text-white/80 leading-relaxed max-w-3xl mx-auto">
            A showcase of my recent work, featuring modern web applications built with 
            cutting-edge technologies and best practices.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <Projects 
        projects={portfolioData.projects}
        isAdminMode={authState.isAuthenticated}
        onUpdate={updateProjects}
      />
    </div>
  );
}