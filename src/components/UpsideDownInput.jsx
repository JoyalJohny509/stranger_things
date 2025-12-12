import React, { useState } from 'react';

const UpsideDownInput = ({ onSend, onFlicker }) => {
    const [text, setText] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            onSend(text);
            setText('');
        }
    };

    return (
        <div className="min-h-screen bg-black text-red-600 flex flex-col items-center justify-center p-4 font-mono">
            <div className="max-w-md w-full border-2 border-red-900/50 p-8 rounded-lg bg-gray-900 shadow-[0_0_50px_rgba(255,0,0,0.2)]">
                <h2 className="text-3xl mb-6 text-center uppercase tracking-widest border-b border-red-900 pb-4">
                    The Upside Down
                </h2>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-xs uppercase tracking-widest mb-2 text-red-400">Message</label>
                        <input
                            type="text"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                            className="w-full bg-black border border-red-800 p-3 text-red-500 focus:outline-none focus:border-red-500 transition-colors uppercase"
                            placeholder="RUN..."
                            maxLength={20}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-red-900/20 border border-red-700 hover:bg-red-900/40 hover:scale-[1.02] transition-all text-red-500 uppercase tracking-widest"
                    >
                        Send Signal
                    </button>
                </form>

                <div className="mt-12 pt-6 border-t border-red-900/30">
                    <label className="block text-xs uppercase tracking-widest mb-4 text-red-400 text-center">Entity Presence</label>
                    <button
                        onClick={onFlicker}
                        className="w-full py-4 bg-transparent border-2 border-dashed border-red-600 hover:bg-red-600 hover:text-black transition-colors text-red-600 uppercase font-bold tracking-widest animate-pulse"
                    >
                        ⚠️ DEMOGORGON ALERT ⚠️
                    </button>
                </div>
            </div>

            <div className="mt-8 text-center text-xs text-gray-700">
                Open this app in another tab to see the Reciever view.
            </div>
        </div>
    );
};

export default UpsideDownInput;
