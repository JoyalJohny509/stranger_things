import React, { useState } from 'react';
import Wall from './components/Wall';
import UpsideDownInput from './components/UpsideDownInput';
import { useCommunication } from './hooks/useCommunication';

function App() {
  // Simple role selection state
  // null = selector, 'wall' = receiver, 'upsidedown' = sender
  const [role, setRole] = useState(null);

  const { activeChar, isFlickering, sendMessage, triggerFlicker } = useCommunication();

  if (!role) {
    return (
      <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center font-serif p-4">
        <h1 className="text-5xl md:text-7xl mb-12 text-red-600 text-center" style={{ fontFamily: '"Creepster", cursive' }}>
          Stranger Things
        </h1>
        <div className="flex flex-col md:flex-row gap-8">
          <button
            onClick={() => setRole('wall')}
            className="px-8 py-4 border-2 border-white/20 hover:border-white hover:bg-white/10 transition-all text-xl rounded-lg w-64"
          >
            The Wall
          </button>
          <button
            onClick={() => setRole('upsidedown')}
            className="px-8 py-4 border-2 border-red-900/50 hover:border-red-600 hover:bg-red-900/20 text-red-500 transition-all text-xl rounded-lg w-64"
          >
            The Upside Down
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Back button for demo purposes */}
      <button
        onClick={() => setRole(null)}
        className="fixed top-2 right-2 z-50 text-xs text-white/30 hover:text-white bg-black/50 px-2 py-1 rounded"
      >
        Switch Role
      </button>

      {role === 'wall' ? (
        <Wall activeChar={activeChar} isFlickering={isFlickering} />
      ) : (
        <UpsideDownInput onSend={sendMessage} onFlicker={triggerFlicker} />
      )}
    </div>
  );
}

export default App;
