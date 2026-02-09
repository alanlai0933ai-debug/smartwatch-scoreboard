
import React, { useState, useCallback } from 'react';
import { ResetIcon, EditIcon, CheckIcon } from './components/icons';

const App: React.FC = () => {
  const [scoreA, setScoreA] = useState<number>(0);
  const [scoreB, setScoreB] = useState<number>(0);
  const [nameA, setNameA] = useState<string>('HOME');
  const [nameB, setNameB] = useState<string>('GUEST');
  const [isEditing, setIsEditing] = useState<boolean>(false);

  const handleIncrement = useCallback((team: 'A' | 'B') => {
    if (isEditing) return;
    if (team === 'A') {
      setScoreA(s => s + 1);
    } else {
      setScoreB(s => s + 1);
    }
  }, [isEditing]);

  const handleDecrement = useCallback((team: 'A' | 'B') => {
    if (isEditing) return;
    if (team === 'A') {
      setScoreA(s => Math.max(0, s - 1));
    } else {
      setScoreB(s => Math.max(0, s - 1));
    }
  }, [isEditing]);

  const handleReset = useCallback(() => {
    setScoreA(0);
    setScoreB(0);
  }, []);

  const stopPropagation = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  return (
    <main className="h-screen w-screen bg-black text-white flex flex-col font-sans select-none overflow-hidden">
      <div className="flex-1 flex flex-col">
        {/* Team A Panel */}
        <div 
          className="flex-1 bg-red-600 flex flex-col items-center justify-center p-2 relative transition-colors duration-200"
          onClick={() => handleIncrement('A')}
        >
          <button 
            onClick={(e) => {
              stopPropagation(e);
              handleDecrement('A');
            }}
            className="absolute top-2 right-2 bg-black bg-opacity-20 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold active:bg-opacity-40 transition-all active:scale-90"
            aria-label="Decrement Home Score"
          >
            -
          </button>
          {isEditing ? (
            <input 
              type="text"
              value={nameA}
              onChange={(e) => setNameA(e.target.value.toUpperCase())}
              onClick={stopPropagation}
              className="bg-transparent border-b-2 border-white text-center text-3xl md:text-4xl font-semibold uppercase w-4/5 focus:outline-none focus:border-red-200"
            />
          ) : (
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-wider">{nameA}</h2>
          )}
          <p className="text-8xl md:text-9xl font-bold font-mono tracking-tighter my-1">{scoreA}</p>
        </div>

        {/* Team B Panel */}
        <div 
          className="flex-1 bg-blue-600 flex flex-col items-center justify-center p-2 relative transition-colors duration-200"
          onClick={() => handleIncrement('B')}
        >
          <button 
            onClick={(e) => {
              stopPropagation(e);
              handleDecrement('B');
            }}
            className="absolute top-2 right-2 bg-black bg-opacity-20 rounded-full w-10 h-10 flex items-center justify-center text-2xl font-bold active:bg-opacity-40 transition-all active:scale-90"
            aria-label="Decrement Guest Score"
          >
            -
          </button>
          {isEditing ? (
            <input 
              type="text"
              value={nameB}
              onChange={(e) => setNameB(e.target.value.toUpperCase())}
              onClick={stopPropagation}
              className="bg-transparent border-b-2 border-white text-center text-3xl md:text-4xl font-semibold uppercase w-4/5 focus:outline-none focus:border-blue-200"
            />
          ) : (
            <h2 className="text-3xl md:text-4xl font-semibold uppercase tracking-wider">{nameB}</h2>
          )}
          <p className="text-8xl md:text-9xl font-bold font-mono tracking-tighter my-1">{scoreB}</p>
        </div>
      </div>

      {/* Controls Footer */}
      <footer className="w-full bg-gray-900 p-2 flex justify-around items-center flex-shrink-0">
        <button 
          onClick={handleReset} 
          className="flex flex-col items-center justify-center text-gray-300 hover:text-white transition-colors p-2 rounded-lg active:bg-gray-700"
        >
          <ResetIcon className="w-6 h-6" />
          <span className="text-xs mt-1">RESET</span>
        </button>
        <button 
          onClick={() => setIsEditing(!isEditing)} 
          className="flex flex-col items-center justify-center text-gray-300 hover:text-white transition-colors p-2 rounded-lg active:bg-gray-700"
        >
          {isEditing ? <CheckIcon className="w-6 h-6" /> : <EditIcon className="w-6 h-6" />}
          <span className="text-xs mt-1">{isEditing ? 'DONE' : 'EDIT'}</span>
        </button>
      </footer>
    </main>
  );
};

export default App;
