import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './GamePage.css';

interface Question {
  num1: number;
  num2: number;
  operator: string;
  answer: number;
  userAnswer: string;
  blankPosition?: 'num1' | 'num2' | 'operator'; // For medium mode
}

const GamePage: React.FC = () => {
  const { difficulty } = useParams<{ difficulty: string }>();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [questionTimeLeft, setQuestionTimeLeft] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [startTime, setStartTime] = useState<number>(0);
  const [totalTimeUsed, setTotalTimeUsed] = useState<number>(0);

  const operators = ['+', '-', '*', '/'];
  const operatorsEasyMedium = ['+', '-']; // Easy and Medium only use addition and subtraction
  
  // Determine settings based on difficulty
  const getGameSettings = () => {
    switch(difficulty) {
      case 'easy':
        return { maxNumber: 30, timeLimit: 600, useBlank: false }; // 10 min
      case 'medium':
        return { maxNumber: 30, timeLimit: 480, useBlank: true }; // 8 min
      case 'high':
        return { maxNumber: 50, timeLimit: 600, useBlank: false }; // 10 min
      case 'advance':
        return { maxNumber: 50, timeLimit: 480, useBlank: true }; // 8 min
      default:
        return { maxNumber: 30, timeLimit: 600, useBlank: false };
    }
  };

  const settings = getGameSettings();
  const maxNumber = settings.maxNumber;
  const timeLimit = settings.timeLimit;
  const timePerQuestion = Math.floor(timeLimit / 10); // 10 questions

  const generateQuestion = useCallback((): Question => {
    const operatorList = (difficulty === 'easy' || difficulty === 'medium') ? operatorsEasyMedium : operators;
    const operator = operatorList[Math.floor(Math.random() * operatorList.length)];
    let num1 = 0;
    let num2 = 0;
    let answer = 0;

    if (operator === '+') {
      // Addition: no carry-over (each digit addition < 10)
      // Generate numbers that when added don't require carrying
      let valid = false;
      while (!valid) {
        num1 = Math.floor(Math.random() * maxNumber) + 1;
        num2 = Math.floor(Math.random() * maxNumber) + 1;
        
        // Check each digit position doesn't carry
        const str1 = num1.toString();
        const str2 = num2.toString();
        const maxLen = Math.max(str1.length, str2.length);
        
        valid = true;
        for (let i = 0; i < maxLen; i++) {
          const digit1 = parseInt(str1[str1.length - 1 - i] || '0');
          const digit2 = parseInt(str2[str2.length - 1 - i] || '0');
          if (digit1 + digit2 >= 10) {
            valid = false;
            break;
          }
        }
      }
      answer = num1 + num2;
      
    } else if (operator === '-') {
      // Subtraction: no borrowing (each digit subtraction >= 0)
      let valid = false;
      while (!valid) {
        num1 = Math.floor(Math.random() * maxNumber) + 1;
        num2 = Math.floor(Math.random() * maxNumber) + 1;
        
        // Ensure num1 > num2 for positive result
        if (num1 < num2) {
          [num1, num2] = [num2, num1];
        }
        
        // Check each digit position doesn't need borrowing
        const str1 = num1.toString();
        const str2 = num2.toString();
        
        valid = true;
        for (let i = 0; i < str2.length; i++) {
          const digit1 = parseInt(str1[str1.length - 1 - i] || '0');
          const digit2 = parseInt(str2[str2.length - 1 - i] || '0');
          if (digit1 < digit2) {
            valid = false;
            break;
          }
        }
      }
      answer = num1 - num2;
      
    } else if (operator === '*') {
      // Multiplication: result (product) <= 20
      let valid = false;
      while (!valid) {
        num1 = Math.floor(Math.random() * 10) + 1; // 1-10
        num2 = Math.floor(Math.random() * 10) + 1; // 1-10
        answer = num1 * num2;
        if (answer <= 20) {
          valid = true;
        }
      }
      
    } else if (operator === '/') {
      // Division: dividend <= 20, ensure clean division
      let valid = false;
      while (!valid) {
        num2 = Math.floor(Math.random() * 10) + 1; // divisor 1-10
        answer = Math.floor(Math.random() * 10) + 1; // quotient 1-10
        num1 = num2 * answer; // dividend
        if (num1 <= 20) {
          valid = true;
        }
      }
    }

    // For medium and advance mode, randomly choose what to blank out
    let blankPosition: 'num1' | 'num2' | 'operator' | undefined;
    if (difficulty === 'medium' || difficulty === 'advance') {
      const positions: ('num1' | 'num2' | 'operator')[] = ['num1', 'num2', 'operator'];
      blankPosition = positions[Math.floor(Math.random() * positions.length)];
    }

    return {
      num1,
      num2,
      operator,
      answer,
      userAnswer: '',
      blankPosition
    };
  }, [maxNumber, difficulty]);

  const initializeGame = useCallback(() => {
    const newQuestions = Array.from({ length: 10 }, () => generateQuestion());
    setQuestions(newQuestions);
    setCurrentIndex(0);
    setTimeLeft(timeLimit);
    setQuestionTimeLeft(timePerQuestion);
    setIsGameOver(false);
    setShowResult(false);
    setScore(0);
    setStartTime(Date.now());
    setTotalTimeUsed(0);
  }, [generateQuestion, timeLimit, timePerQuestion]);

  useEffect(() => {
    initializeGame();
  }, [initializeGame]);

  const calculateScore = () => {
    let correctCount = 0;
    questions.forEach(q => {
      if (difficulty === 'easy' || difficulty === 'high') {
        // Easy and High: just check the answer
        if (parseFloat(q.userAnswer) === q.answer) {
          correctCount++;
        }
      } else {
        // Medium and Advance: check based on blank position
        if (q.blankPosition === 'operator') {
          if (q.userAnswer === q.operator) {
            correctCount++;
          }
        } else if (q.blankPosition === 'num1') {
          if (parseFloat(q.userAnswer) === q.num1) {
            correctCount++;
          }
        } else if (q.blankPosition === 'num2') {
          if (parseFloat(q.userAnswer) === q.num2) {
            correctCount++;
          }
        }
      }
    });
    return correctCount;
  };

  const getQuestionStatus = (question: Question) => {
    if (!question.userAnswer) {
      return 'skipped'; // Chưa thực hiện
    }

    if (difficulty === 'easy' || difficulty === 'high') {
      return parseFloat(question.userAnswer) === question.answer ? 'correct' : 'incorrect';
    } else {
      if (question.blankPosition === 'operator') {
        return question.userAnswer === question.operator ? 'correct' : 'incorrect';
      } else if (question.blankPosition === 'num1') {
        return parseFloat(question.userAnswer) === question.num1 ? 'correct' : 'incorrect';
      } else if (question.blankPosition === 'num2') {
        return parseFloat(question.userAnswer) === question.num2 ? 'correct' : 'incorrect';
      }
    }
    return 'skipped';
  };

  const formatQuestionDisplay = (question: Question, index: number) => {
    const status = getQuestionStatus(question);
    const statusIcon = status === 'correct' ? '✓' : status === 'incorrect' ? '✗' : '○';
    const statusClass = status === 'correct' ? 'correct' : status === 'incorrect' ? 'incorrect' : 'skipped';

    if (difficulty === 'easy' || difficulty === 'high') {
      return (
        <div key={index} className={`history-item ${statusClass}`}>
          <span className="history-number">{index + 1}.</span>
          <span className="history-equation">
            {question.num1} {question.operator} {question.num2} = {question.userAnswer || '?'}
          </span>
          <span className={`history-status ${statusClass}`}>{statusIcon}</span>
        </div>
      );
    } else {
      // Medium or Advance mode
      let equation = '';
      if (question.blankPosition === 'num1') {
        equation = `${question.userAnswer || '?'} ${question.operator} ${question.num2} = ${question.answer}`;
      } else if (question.blankPosition === 'operator') {
        equation = `${question.num1} ${question.userAnswer || '?'} ${question.num2} = ${question.answer}`;
      } else {
        equation = `${question.num1} ${question.operator} ${question.userAnswer || '?'} = ${question.answer}`;
      }
      
      return (
        <div key={index} className={`history-item ${statusClass}`}>
          <span className="history-number">{index + 1}.</span>
          <span className="history-equation">{equation}</span>
          <span className={`history-status ${statusClass}`}>{statusIcon}</span>
        </div>
      );
    }
  };

  useEffect(() => {
    if (timeLeft > 0 && !isGameOver) {
      const timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !isGameOver && questions.length > 0) {
      // Auto finish when time is up
      const endTime = Date.now();
      const timeUsed = Math.floor((endTime - startTime) / 1000);
      setTotalTimeUsed(timeUsed);
      const finalScore = calculateScore();
      setScore(finalScore);
      setIsGameOver(true);
      setShowResult(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, isGameOver]);

  // Timer for each question
  useEffect(() => {
    if (questionTimeLeft > 0 && !isGameOver) {
      const timer = setTimeout(() => {
        setQuestionTimeLeft(questionTimeLeft - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else if (questionTimeLeft === 0 && !isGameOver && questions.length > 0) {
      // Auto move to next question when time is up
      if (currentIndex < questions.length - 1) {
        // Move to next question
        setCurrentIndex(currentIndex + 1);
        setQuestionTimeLeft(timePerQuestion);
      } else {
        // Last question, auto finish
        const endTime = Date.now();
        const timeUsed = Math.floor((endTime - startTime) / 1000);
        setTotalTimeUsed(timeUsed);
        const finalScore = calculateScore();
        setScore(finalScore);
        setIsGameOver(true);
        setShowResult(true);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [questionTimeLeft, isGameOver, currentIndex]);

  // Reset question timer when changing questions
  useEffect(() => {
    if (!isGameOver) {
      setQuestionTimeLeft(timePerQuestion);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIndex]);

  // Auto focus input when question changes
  useEffect(() => {
    if (inputRef.current && !isGameOver) {
      inputRef.current.focus();
    }
  }, [currentIndex, isGameOver]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleInputChange = (value: string) => {
    const updatedQuestions = [...questions];
    updatedQuestions[currentIndex].userAnswer = value;
    setQuestions(updatedQuestions);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const getCompliment = (score: number) => {
    if (score === 10) return 'Con thật xuất sắc';
    if (score >= 8) return 'Con làm tốt lắm';
    if (score === 7) return 'Con đã làm khá tốt';
    return 'Con cần cố gắng hơn';
  };

  const handleFinish = () => {
    const finalScore = calculateScore();
    const endTime = Date.now();
    const timeUsed = Math.floor((endTime - startTime) / 1000); // in seconds
    setTotalTimeUsed(timeUsed);
    setScore(finalScore);
    setIsGameOver(true);
    setShowResult(true);
  };

  const handlePlayAgain = () => {
    initializeGame();
  };

  const handleGoHome = () => {
    navigate('/');
  };

  const currentQuestion = questions[currentIndex];

  if (!currentQuestion) {
    return <div>Loading...</div>;
  }

  return (
    <div className="game-page">
      <div className="game-header">
        <button className="home-btn" onClick={handleGoHome}>
          🏠 Home
        </button>
        <div className="timer">
          ⏱️ {formatTime(timeLeft)}
        </div>
      </div>

      <div className="game-container">
        <div className="question-header">
          <div className="question-number">
            Câu {currentIndex + 1}/10
          </div>
          <div className="question-timer">
            ⏱️ {questionTimeLeft}s
          </div>
        </div>

        {difficulty === 'easy' || difficulty === 'high' ? (
          <div className="question">
            <div className="equation">
              <span className="number">{currentQuestion.num1}</span>
              <span className="operator">{currentQuestion.operator}</span>
              <span className="number">{currentQuestion.num2}</span>
              <span className="equals">=</span>
              <input
                ref={inputRef}
                type="number"
                className="answer-input"
                value={currentQuestion.userAnswer}
                onChange={(e) => handleInputChange(e.target.value)}
                placeholder="?"
                disabled={isGameOver}
              />
            </div>
          </div>
        ) : (
          <div className="question">
            <div className="equation">
              {currentQuestion.blankPosition === 'num1' ? (
                <input
                  ref={inputRef}
                  type="number"
                  className="answer-input"
                  value={currentQuestion.userAnswer}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="?"
                  disabled={isGameOver}
                />
              ) : (
                <span className="number">{currentQuestion.num1}</span>
              )}
              
              {currentQuestion.blankPosition === 'operator' ? (
                <input
                  ref={inputRef}
                  type="text"
                  className="operator-input"
                  value={currentQuestion.userAnswer}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="?"
                  maxLength={1}
                  disabled={isGameOver}
                />
              ) : (
                <span className="operator">{currentQuestion.operator}</span>
              )}
              
              {currentQuestion.blankPosition === 'num2' ? (
                <input
                  ref={inputRef}
                  type="number"
                  className="answer-input"
                  value={currentQuestion.userAnswer}
                  onChange={(e) => handleInputChange(e.target.value)}
                  placeholder="?"
                  disabled={isGameOver}
                />
              ) : (
                <span className="number">{currentQuestion.num2}</span>
              )}
              
              <span className="equals">=</span>
              <span className="number">{currentQuestion.answer}</span>
            </div>
          </div>
        )}

        <div className="navigation-buttons">
          <button
            className="nav-btn"
            onClick={handlePrevious}
            disabled={currentIndex === 0}
          >
            ⬅️ Lùi
          </button>
          <button
            className="nav-btn"
            onClick={handleNext}
            disabled={currentIndex === questions.length - 1}
          >
            Tiếp ➡️
          </button>
        </div>

        <button className="finish-btn" onClick={handleFinish} disabled={isGameOver}>
          Hoàn thành
        </button>
      </div>

      {showResult && (
        <div className="result-modal">
          <div className="result-content">
            <h2>Kết quả</h2>
            <div className="score">
              {score}/10
            </div>
            <p className="compliment">{getCompliment(score)}</p>
            
            <div className="time-used">
              <strong>Thời gian hoàn thành:</strong> {Math.floor(totalTimeUsed / 60)} phút {totalTimeUsed % 60} giây
            </div>

            <div className="history-section">
              <h3>Lịch sử làm bài</h3>
              <div className="history-list">
                {questions.map((q, idx) => formatQuestionDisplay(q, idx))}
              </div>
              <div className="history-legend">
                <span className="legend-item">
                  <span className="legend-icon correct">✓</span> Đúng
                </span>
                <span className="legend-item">
                  <span className="legend-icon incorrect">✗</span> Sai
                </span>
                <span className="legend-item">
                  <span className="legend-icon skipped">○</span> Chưa làm
                </span>
              </div>
            </div>

            <div className="result-buttons">
              <button className="result-btn play-again" onClick={handlePlayAgain}>
                Chơi lại
              </button>
              <button className="result-btn go-home" onClick={handleGoHome}>
                Về trang chủ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GamePage;
