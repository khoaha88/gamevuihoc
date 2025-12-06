import React from 'react';
import { useNavigate } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const handleDifficultySelect = (difficulty: string) => {
    navigate(`/game/${difficulty}`);
  };

  return (
    <div className="home-page">
      <div className="home-container">
        <h1 className="game-title">GAME VUI HỌC</h1>
        <div className="difficulty-menu">
          <button 
            className="difficulty-btn easy"
            onClick={() => handleDifficultySelect('easy')}
          >
            Easy
          </button>
          <button 
            className="difficulty-btn medium"
            onClick={() => handleDifficultySelect('medium')}
          >
            Medium
          </button>
          <button 
            className="difficulty-btn high"
            onClick={() => handleDifficultySelect('high')}
          >
            High
          </button>
          <button 
            className="difficulty-btn advance"
            onClick={() => handleDifficultySelect('advance')}
          >
            Advance
          </button>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
