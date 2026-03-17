import React from 'react';
import { FaQuestion } from 'react-icons/fa';

function Card({ card, isFlipped, isMatched, onFlip }) {
    const handleClick = () => {
        if (!isFlipped && !isMatched) {
            onFlip(card.id);
        }
    };

    const isOpen = isFlipped || isMatched;
    const IconComponent = card.icon;

    return (
        <div
            onClick={handleClick}
            className={`relative w-20 h-20 sm:w-24 sm:h-24 cursor-pointer [perspective:1000px] transition-all duration-300 ${
                !isOpen ? 'hover:scale-105 hover:shadow-[0_0_15px_rgba(168,85,247,0.6)]' : ''
            }`}
        >
            <div
                className={`w-full h-full duration-500 [transform-style:preserve-3d] ${
                    isOpen ? '[transform:rotateY(180deg)]' : ''
                }`}
            >
                <div className="absolute w-full h-full [backface-visibility:hidden] bg-gradient-to-br from-purple-600 to-indigo-700 rounded-xl flex items-center justify-center shadow-lg border-2 border-indigo-400/50">
                    <FaQuestion className="text-white/70 text-3xl" />
                </div>

                <div className={`absolute w-full h-full [backface-visibility:hidden] [transform:rotateY(180deg)] bg-white rounded-xl flex items-center justify-center shadow-lg border-2 border-gray-200 ${
                    isMatched ? 'ring-4 ring-green-400 shadow-[0_0_15px_rgba(74,222,128,0.5)]' : ''
                }`}>
                    <span className={isOpen ? 'animate-bounce-once' : ''}>
                        <IconComponent style={{ color: card.color }} className="text-4xl sm:text-5xl" />
                    </span>
                </div>
            </div>
        </div>
    );
}

export default Card;