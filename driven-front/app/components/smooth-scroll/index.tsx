'use client';
import { ReactNode } from 'react';
import { ReactLenis } from 'lenis/react';
import type { LenisRef } from 'lenis/react';
import { cancelFrame, frame } from 'framer-motion';
import { useEffect, useRef } from 'react';

export const SmoothScrolling = ({ children }: { children: ReactNode }) => {
    const lenisRef = useRef<LenisRef>(null);

    useEffect(() => {
        function update(data: { timestamp: number }) {
            const time = data.timestamp;
            lenisRef.current?.lenis?.raf(time);
        }

        frame.update(update, true);

        return () => cancelFrame(update);
    }, []);

    return (
        <ReactLenis
            root
            options={{ autoRaf: false, lerp: 0.15 }}
            ref={lenisRef}
        >
            {children}
        </ReactLenis>
    );
};
