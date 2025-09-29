import React from 'react';
import { usePortfolio } from '../hooks/usePortfolio';
import { useAuthContext } from '../components/AuthProvider';
import { Skills } from '../components/Skills';

export function AboutPage() {
  const { portfolioData, updatePortfolioData } = usePortfolio();
  const { authState } = useAuthContext();

  const updateSkills = (skills: typeof portfolioData.skills) => {
    updatePortfolioData({ ...portfolioData, skills });
  };

  return (
    <div className="pt-16">
      {/* About Hero */}
      <section className="py-20 px-4 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-8">About Me</h1>
          <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
            {portfolioData.personalInfo.bio}
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <Skills 
        skills={portfolioData.skills}
        isAdminMode={authState.isAuthenticated}
        onUpdate={updateSkills}
      />

      {/* Additional Info */}
      <section className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">My Journey</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                I started my journey in web development with a passion for creating beautiful, 
                functional websites. Over the years, I've honed my skills in modern frameworks 
                and technologies, always staying up-to-date with the latest industry trends.
              </p>
              <p className="text-gray-600 leading-relaxed">
                My approach combines technical expertise with creative problem-solving, 
                ensuring that every project not only looks great but also performs exceptionally well.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">What Drives Me</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                I believe in the power of technology to solve real-world problems and create 
                meaningful experiences. Every line of code I write is aimed at making the web 
                a better, more accessible place.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Continuous learning is at the core of my philosophy. The tech industry evolves 
                rapidly, and I'm committed to growing alongside it, always exploring new 
                technologies and methodologies.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}