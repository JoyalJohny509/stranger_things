import React from 'react';
import clsx from 'clsx';

const Bulb = ({ char, color, isActive, isFlickering }) => {
    // Map color names to specific Tailwind/CSS classes
    const colorClasses = {
        red: 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)]',
        blue: 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]',
        green: 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]',
        yellow: 'bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.8)]',
        purple: 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]',
        pink: 'bg-pink-500 shadow-[0_0_10px_rgba(236,72,153,0.8)]',
        white: 'bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]',
    };

    const activeColorClasses = {
        red: 'shadow-[0_0_20px_#ef4444,0_0_40px_#ef4444]',
        blue: 'shadow-[0_0_20px_#3b82f6,0_0_40px_#3b82f6]',
        green: 'shadow-[0_0_20px_#22c55e,0_0_40px_#22c55e]',
        yellow: 'shadow-[0_0_20px_#eab308,0_0_40px_#eab308]',
        purple: 'shadow-[0_0_20px_#a855f7,0_0_40px_#a855f7]',
        pink: 'shadow-[0_0_20px_#ec4899,0_0_40px_#ec4899]',
        white: 'shadow-[0_0_20px_#ffffff,0_0_40px_#ffffff]',
    }

    const baseClass = "w-8 h-12 rounded-full relative transition-all duration-200";
    const glowClass = isActive ? `opacity-100 scale-110 z-10 ${activeColorClasses[color]}` : "opacity-40 scale-100";
    const flickerClass = isFlickering ? "animate-breath-fast" : "";

    return (
        <div className="flex flex-col items-center m-2 sm:m-4 relative group">
            {/* Wire segment (visual only) */}
            <div className="absolute -top-8 w-full h-8 border-b-2 border-gray-800 transform rotate-12 via-transparent"></div>

            {/* The Bulb */}
            <div
                className={clsx(baseClass, colorClasses[color], glowClass, flickerClass)}
                style={{
                    // Add a subtle socket
                    marginTop: '4px'
                }}
            >
                <div className="absolute -top-1 left-1/2 transform -translate-x-1/2 w-4 h-3 bg-green-900 rounded-sm"></div>
            </div>

            {/* The Character */}
            <span className="text-black font-extrabold text-2xl sm:text-4xl mt-2 font-serif opacity-80"
                style={{ fontFamily: '"Creepster", cursive', textShadow: '1px 1px 0px rgba(0,0,0,0.5)' }}>
                {char}
            </span>
        </div>
    );
};

export default Bulb;
