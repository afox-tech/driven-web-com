import { AnimatePresence, motion } from 'motion/react';
import { FC } from 'react';
import { contentAnim, modalAnim } from './animations';
import styles from './styles.module.css';

interface VideoModalProps {
    isOpen: boolean;
    onClose: () => void;
    videoUrl: string;
}

export const VideoModal: FC<VideoModalProps> = ({
    isOpen,
    onClose,
    videoUrl,
}) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    variants={modalAnim}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className={styles.modalOverlay}
                    onClick={onClose}
                >
                    <motion.div
                        variants={contentAnim}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className={styles.modalContent}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className={styles.closeButton}
                            onClick={onClose}
                        >
                            ×
                        </button>
                        <video
                            className={styles.video}
                            src={videoUrl}
                            autoPlay
                            controls
                            playsInline
                        />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
