import React, { useEffect, useState } from 'react';

const RevealTransition = ({ isAnimating, onReveal, onComplete }) => {
    const [animateClass, setAnimateClass] = useState('');

    useEffect(() => {
        if (isAnimating) {
            setAnimateClass('revealer--animate');

            // Speed up to 1 second total
            // Reveal roughly halfway (0.5s)
            const revealTimer = setTimeout(() => {
                onReveal();
            }, 100);

            const completeTimer = setTimeout(() => {
                setAnimateClass('');
                onComplete();
            }, 500);

            return () => {
                clearTimeout(revealTimer);
                clearTimeout(completeTimer);
            };
        }
    }, [isAnimating, onReveal, onComplete]);

    if (!isAnimating) return null;

    return (
        <div className={`revealer ${animateClass} anim--effect-3`}>
            {/* Layers MUST match the original CSS structure to be picked up by nth-child selectors */}
            <div className="revealer__layer" style={{ backgroundColor: '#ffb400' }}></div>
            <div className="revealer__layer" style={{ backgroundColor: '#eee' }}></div>
            <div className="revealer__layer" style={{ backgroundColor: '#eee' }}></div>
        </div>
    );
};

export default RevealTransition;
