import { useAnimation } from 'motion/react';
import { useEffect, useRef, useState } from 'react';

export const useCarousel = <T>(data: T[]) => {
    const [carouselIndex, setCarouselIndex] = useState(0);
    const [stepWidth, setStepWidth] = useState(0);
    const [visibleItems, setVisibleItems] = useState(0);
    const [carouselActive, setCarouselActive] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const controls = useAnimation();
    const maxIndex = Math.max(0, data.length - visibleItems);

    const handlePrev = () => {
        setCarouselIndex((prev) => Math.max(0, prev - 1));
    };

    const handleNext = () => {
        setCarouselIndex((prev) => Math.min(maxIndex, prev + 1));
    };

    useEffect(() => {
        if (carouselIndex > maxIndex) {
            setCarouselIndex(maxIndex);
        }
    }, [visibleItems, maxIndex]);

    useEffect(() => {
        const calculateStepWidth = () => {
            if (
                containerRef.current &&
                containerRef.current.children.length > 1
            ) {
                const firstItem = containerRef.current
                    .children[0] as HTMLElement;
                const secondItem = containerRef.current
                    .children[1] as HTMLElement;

                if (firstItem && secondItem) {
                    const itemWidth = firstItem.offsetWidth;
                    const gap =
                        secondItem.getBoundingClientRect().left -
                        firstItem.getBoundingClientRect().right;

                    setCarouselActive(
                        (itemWidth + gap) * data.length >
                            containerRef.current.offsetWidth
                    );
                    setStepWidth(itemWidth + gap);
                    setVisibleItems(
                        Math.floor(
                            containerRef.current.offsetWidth / (itemWidth + gap)
                        )
                    );
                }
            } else if (
                containerRef.current &&
                containerRef.current.children.length === 1
            ) {
                const firstItem = containerRef.current
                    .children[0] as HTMLElement;
                if (firstItem) {
                    setStepWidth(firstItem.offsetWidth);
                    setVisibleItems(1);
                    setCarouselActive(false);
                }
            }
        };

        calculateStepWidth();

        window.addEventListener('resize', calculateStepWidth);
        return () => window.removeEventListener('resize', calculateStepWidth);
    }, [data]);

    useEffect(() => {
        if (stepWidth > 0) {
            controls.start({
                x: -(carouselIndex * stepWidth),
                transition: { type: 'spring', stiffness: 300, damping: 30 },
            });
        }
    }, [carouselIndex, stepWidth, controls]);

    return {
        carouselIndex,
        setCarouselIndex,
        stepWidth,
        visibleItems,
        containerRef,
        controls,
        maxIndex,
        handlePrev,
        handleNext,
        carouselActive,
    };
};
