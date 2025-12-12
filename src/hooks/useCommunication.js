import { useState, useEffect, useCallback } from 'react';

const CHANNEL_NAME = 'stranger_things_wall';

// Logic to play the sequence
const processMessage = async (text, setCharFn) => {
    const chars = text.replace(/[^A-Z]/g, '').split('');

    for (const char of chars) {
        setCharFn(char);
        await new Promise(r => setTimeout(r, 1000)); // Light up for 1s
        setCharFn(null);
        await new Promise(r => setTimeout(r, 200)); // Gap
    }
};

export const useCommunication = () => {
    const [activeChar, setActiveChar] = useState(null);
    const [isFlickering, setIsFlickering] = useState(false);

    // Send a message (sequence of lights)
    const sendMessage = useCallback((text) => {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        // Send the raw text to other tabs to process
        channel.postMessage({ type: 'MESSAGE', payload: text.toUpperCase() });

        // Also process locally for the sender (optional, but good for preview)
        processMessage(text.toUpperCase(), setActiveChar);
        channel.close();
    }, []);

    const triggerFlicker = useCallback(() => {
        const channel = new BroadcastChannel(CHANNEL_NAME);
        channel.postMessage({ type: 'FLICKER' });
        setIsFlickering(true);
        setTimeout(() => setIsFlickering(false), 3000); // 3s flicker
        channel.close();
    }, []);



    useEffect(() => {
        const channel = new BroadcastChannel(CHANNEL_NAME);

        channel.onmessage = (event) => {
            const { type, payload } = event.data;
            if (type === 'MESSAGE') {
                processMessage(payload, setActiveChar);
            } else if (type === 'FLICKER') {
                setIsFlickering(true);
                setTimeout(() => setIsFlickering(false), 3000);
            }
        };

        return () => channel.close();
    }, []);

    return {
        activeChar,
        isFlickering,
        sendMessage,
        triggerFlicker
    };
};
