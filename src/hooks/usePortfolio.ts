import { useState, useEffect } from 'react';
import { PortfolioData } from '../types/portfolio';
import { initialPortfolioData } from '../data/initialData';

export function usePortfolio() {
  const [portfolioData, setPortfolioData] = useState<PortfolioData>(initialPortfolioData);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load data from localStorage on component mount
    const savedData = localStorage.getItem('portfolioData');
    if (savedData) {
      try {
        const parsedData = JSON.parse(savedData);
        setPortfolioData(parsedData);
      } catch (error) {
        console.error('Error parsing saved portfolio data:', error);
      }
    }
    setIsLoading(false);
  }, []);

  const updatePortfolioData = (newData: PortfolioData) => {
    setPortfolioData(newData);
    localStorage.setItem('portfolioData', JSON.stringify(newData));
  };

  return {
    portfolioData,
    updatePortfolioData,
    isLoading,
  };
}