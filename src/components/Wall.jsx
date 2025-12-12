import React, { useMemo } from 'react';
import Bulb from './Bulb';

const Wall = ({ activeChar, isFlickering }) => {
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split('');

    // Local state for the "chaos" light effect
    const [flickeringChars, setFlickeringChars] = React.useState([]);

    // Assign random colors to letters deterministically
    const bulbColors = useMemo(() => {
        const colors = ['red', 'blue', 'green', 'yellow', 'purple', 'pink', 'white'];
        return letters.map((char, index) => ({
            char,
            color: colors[index % colors.length]
        }));
    }, []);

    // Handle Demogorgon Alert (Gradual Breath x3)
    React.useEffect(() => {
        if (isFlickering) {
            // Trigger 3 breath cycles. Each cycle is ~1s.
            const runCycle = (count) => {
                if (count >= 3) {
                    setFlickeringChars([]);
                    return;
                }

                // Turn ON random bulbs
                const shuffled = [...letters].sort(() => 0.5 - Math.random());
                const selected = shuffled.slice(0, Math.floor(letters.length / 2));
                setFlickeringChars(selected);

                // After 1s (end of breath animation), reset and start next
                setTimeout(() => {
                    setFlickeringChars([]);
                    setTimeout(() => {
                        runCycle(count + 1);
                    }, 100); // Small gap
                }, 900);
            };

            runCycle(0);

            return () => {
                setFlickeringChars([]);
            };
        }
    }, [isFlickering]);

    return (
        <div className="relative min-h-screen bg-[#3e3226] p-4 flex flex-col items-center justify-center overflow-hidden font-stranger">
            {/* Brick Wall Pattern */}
            <div className="absolute inset-0 z-0 bg-wall-beige bg-brick-pattern opacity-80 mix-blend-multiply pointer-events-none"></div>

            {/* Vignette */}
            <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.8)_100%)] z-10"></div>

            <h1 className="text-4xl md:text-6xl font-serif text-red-600 mb-8 z-20 drop-shadow-lg" style={{ fontFamily: '"Creepster", cursive' }}>
                RUN
            </h1>

            <div className="relative z-20 grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-y-12 gap-x-4 max-w-6xl mx-auto p-4 md:p-10">
                {bulbColors.map(({ char, color }, index) => (
                    <div key={char} className="relative flex flex-col items-center">
                        {/* Wire connecting to right neighbor approximation */}
                        <div className="absolute top-2 left-1/2 w-full h-[50px] border-t-[3px] border-black/80 rounded-[50%] pointer-events-none transform translate-y-[-25px] z-0"></div>

                        <Bulb
                            char={char}
                            color={color}
                            isActive={activeChar === char || flickeringChars.includes(char)}
                            isFlickering={flickeringChars.includes(char)}
                        />
                    </div>
                ))}
            </div>

            <div className="mt-8 text-center text-white/50 z-10 font-mono text-sm">
                Watching for signals from the Upside Down...
            </div>
        </div>
    );
};

export default Wall;
