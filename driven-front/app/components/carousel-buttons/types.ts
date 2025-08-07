export interface CarouselButtonsProps {
    carouselIndex: number;
    maxIndex: number;
    handlePrev: () => void;
    handleNext: () => void;
    className?: string;
    carouselActive?: boolean;
}
