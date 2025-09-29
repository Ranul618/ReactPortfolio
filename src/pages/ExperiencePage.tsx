import React from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { useAuthContext } from '../components/AuthProvider';
import { ExperienceSection } from '../components/Experience';

export function ExperiencePage() {
  const { portfolioData, updatePortfolioData } = usePortfolio();
  const { authState } = useAuthContext();

  const updateExperience = (experience: typeof portfolioData.experience) => {
    updatePortfolioData({ ...portfolioData, experience });
  };

  return (
    <div className="pt-16">
      {/* Experience Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">Experience</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            My professional journey through various roles and companies, 
            building expertise in frontend development and modern web technologies.
          </p>
        </div>
      </section>

      {/* Experience Timeline */}
      <ExperienceSection 
        experience={portfolioData.experience}
        isAdminMode={authState.isAuthenticated}
        onUpdate={updateExperience}
      />
    </div>
  );
}