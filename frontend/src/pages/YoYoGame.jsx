import React, { useState, useEffect } from 'react';
import { Gamepad2, Trophy, Coins, Play, X, Check, Clock } from 'lucide-react';

const YoYoGame = () => {
  const [gameState, setGameState] = useState('menu'); // menu, playing, finished
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [canEarnCoins, setCanEarnCoins] = useState(true);

  const subjects = [
    { id: 'html', name: 'HTML', color: 'from-orange-500 to-orange-600', icon: '🌐' },
    { id: 'css', name: 'CSS', color: 'from-blue-500 to-blue-600', icon: '🎨' },
    { id: 'js', name: 'JavaScript', color: 'from-yellow-500 to-yellow-600', icon: '⚡' },
    { id: 'java', name: 'Java', color: 'from-red-500 to-red-600', icon: '☕' },
    { id: 'react', name: 'React', color: 'from-cyan-500 to-cyan-600', icon: '⚛️' },
    { id: 'redux', name: 'Redux', color: 'from-purple-500 to-purple-600', icon: '🔄' },
    { id: 'tailwind', name: 'Tailwind', color: 'from-teal-500 to-teal-600', icon: '💨' },
    { id: 'c++', name: 'C++', color: 'from-indigo-500 to-indigo-600', icon: '⚙️' }
  ];

  useEffect(() => {
    if (gameState === 'playing' && timeLeft > 0 && !showResult) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showResult) {
      handleAnswer(null);
    }
  }, [timeLeft, gameState, showResult]);

  const startGame = async (subjectId) => {
    setSelectedSubject(subjects.find(s => s.id === subjectId));
    setGameState('loading');

    try {
      const token = localStorage.getItem('token');
      const response = await fetch(`http://localhost:5000/api/yoyo/questions/${subjectId}`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      const data = await response.json();
      
      // 25 ta tasodifiy savol tanlash
      const shuffled = data.sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 25);
      
      setQuestions(selected);
      setGameState('playing');
      setCurrentQuestion(0);
      setScore(0);
      setTimeLeft(20);
    } catch (error) {
      console.error('Xato:', error);
      alert('Savollarni yuklashda xatolik');
      setGameState('menu');
    }
  };

  const handleAnswer = (answerIndex) => {
    setSelectedAnswer(answerIndex);
    setShowResult(true);

    const isCorrect = answerIndex === questions[currentQuestion].correct;
    if (isCorrect) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer(null);
        setShowResult(false);
        setTimeLeft(20);
      } else {
        finishGame();
      }
    }, 2000);
  };

  const finishGame = async () => {
    const coinsEarned = score; // Har bir to'g'ri javob uchun 1 coin

    try {
      const token = localStorage.getItem('token');
      const response = await fetch('http://localhost:5000/api/yoyo/play', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          subject: selectedSubject.id,
          score,
          coinsEarned
        })
      });

      const data = await response.json();
      setCanEarnCoins(data.earned);
      setGameState('finished');
    } catch (error) {
      console.error('Xato:', error);
      setGameState('finished');
    }
  };

  // Menu Screen
  if (gameState === 'menu') {
    return (
      <div className="gradient-bg p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-6xl font-bold text-white mb-4 flex items-center justify-center gap-4">
              <Gamepad2 className="w-16 h-16" />
              YoYo O'yini
            </h1>
            <p className="text-white text-xl">
              Bilimingizni sinab ko'ring va coin yutib oling!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {subjects.map(subject => (
              <button
                key={subject.id}
                onClick={() => startGame(subject.id)}
                className={`bg-gradient-to-br ${subject.color} p-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300`}
              >
                <div className="text-6xl mb-4">{subject.icon}</div>
                <h3 className="text-2xl font-bold text-white">{subject.name}</h3>
                <p className="text-white/90 text-sm mt-2">25 ta savol</p>
              </button>
            ))}
          </div>

          <div className="mt-12 bg-white/20 backdrop-blur-lg rounded-2xl p-6 text-white">
            <h3 className="text-xl font-bold mb-4">📋 Qoidalar:</h3>
            <ul className="space-y-2 text-white/90">
              <li>✅ Har bir to'g'ri javob uchun 1 coin</li>
              <li>⏰ Har bir savol uchun 20 soniya vaqt</li>
              <li>🎯 Jami 25 ta savol</li>
              <li>💰 Kuniga bir marta coin yutish mumkin</li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  // Playing Screen
  if (gameState === 'playing') {
    const question = questions[currentQuestion];
    const progress = ((currentQuestion + 1) / questions.length) * 100;

    return (
      <div className="gradient-bg p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="gradient-card p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-4">
                <div className="text-4xl">{selectedSubject.icon}</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedSubject.name}</h2>
                  <p className="text-gray-600">Savol {currentQuestion + 1}/{questions.length}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 px-6 py-3 rounded-xl">
                  <p className="text-sm text-gray-600">Ball</p>
                  <p className="text-2xl font-bold text-blue-600">{score}</p>
                </div>
                <div className={`px-6 py-3 rounded-xl ${timeLeft <= 5 ? 'bg-red-100' : 'bg-green-100'}`}>
                  <Clock className={`w-6 h-6 mx-auto ${timeLeft <= 5 ? 'text-red-600' : 'text-green-600'}`} />
                  <p className={`text-2xl font-bold ${timeLeft <= 5 ? 'text-red-600' : 'text-green-600'}`}>
                    {timeLeft}
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-white/10 rounded-full h-3">
              <div
                className="bg-gradient-to-r from-blue-300/80 to-purple-300/80 h-3 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <div className="gradient-card p-8 mb-6">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">
              {question.question}
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {question.options.map((option, index) => {
                const isSelected = selectedAnswer === index;
                const isCorrect = index === question.correct;
                let buttonClass = "bg-gray-100 hover:bg-gray-200 text-gray-800";

                if (showResult) {
                  if (isCorrect) {
                    buttonClass = "bg-green-500 text-white";
                  } else if (isSelected && !isCorrect) {
                    buttonClass = "bg-red-500 text-white";
                  }
                }

                return (
                  <button
                    key={index}
                    onClick={() => !showResult && handleAnswer(index)}
                    disabled={showResult}
                      className={`${buttonClass} p-6 rounded-xl font-semibold text-lg transition-all transform hover:scale-105 disabled:cursor-not-allowed flex items-center justify-between`}
                  >
                    <span>{option}</span>
                    {showResult && isCorrect && <Check className="w-6 h-6" />}
                    {showResult && isSelected && !isCorrect && <X className="w-6 h-6" />}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Finished Screen
  if (gameState === 'finished') {
    const percentage = Math.round((score / questions.length) * 100);
    const coinsEarned = canEarnCoins ? score : 0;

    return (
      <div className="gradient-bg p-6 flex items-center justify-center">
        <div className="max-w-2xl w-full gradient-card shadow-2xl p-12 text-center border border-white/10">
          <div className="text-6xl mb-6">
            {percentage >= 80 ? '🏆' : percentage >= 60 ? '🎉' : percentage >= 40 ? '👍' : '💪'}
          </div>
          
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            {percentage >= 80 ? 'Ajoyib!' : percentage >= 60 ? 'Yaxshi!' : percentage >= 40 ? 'Yomon emas!' : 'Harakat qiling!'}
          </h2>

          <div className="grid grid-cols-3 gap-6 my-8">
            <div className="bg-blue-50 p-6 rounded-xl">
              <Trophy className="w-12 h-12 mx-auto mb-2 text-blue-600" />
              <p className="text-3xl font-bold text-blue-600">{score}/{questions.length}</p>
              <p className="text-gray-600">To'g'ri javoblar</p>
            </div>
            
            <div className="bg-purple-50 p-6 rounded-xl">
              <div className="text-3xl font-bold text-purple-600 mb-2">{percentage}%</div>
              <p className="text-gray-600">Natija</p>
            </div>

            <div className="bg-yellow-50 p-6 rounded-xl">
              <Coins className="w-12 h-12 mx-auto mb-2 text-yellow-600" />
              <p className="text-3xl font-bold text-yellow-600">+{coinsEarned}</p>
              <p className="text-gray-600">Coin yutdingiz</p>
            </div>
          </div>

          {!canEarnCoins && (
            <div className="bg-orange-50 border-2 border-orange-200 rounded-xl p-4 mb-6">
              <p className="text-orange-700">
                ⚠️ Bugun allaqachon coin yutib olgansiz. Ertaga qaytadan o'ynang!
              </p>
            </div>
          )}

          <div className="flex gap-4">
            <button
              onClick={() => setGameState('menu')}
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white py-4 rounded-xl font-bold text-lg hover:from-blue-600 hover:to-purple-600 transition-all"
            >
              Bosh menyu
            </button>
            <button
              onClick={() => startGame(selectedSubject.id)}
              className="flex-1 bg-gradient-to-r from-green-500 to-blue-500 text-white py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-blue-600 transition-all"
            >
              Qayta o'ynash
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-500 border-t-transparent mx-auto mb-4"></div>
        <p className="text-xl text-gray-600">Yuklanmoqda...</p>
      </div>
    </div>
  );
};

export default YoYoGame;
