'use client';

import { motion } from 'motion/react';
import Image from 'next/image';
import React from 'react';

import { Comment } from '@/icons/comment';
import { Like } from '@/icons/like';
import { More } from '@/icons/more';
import { getTimeAgo } from '@/utils/date';
import { postAnim } from './animations';
import styles from './styles.module.css';
import { PostListProps } from './types';

export const Posts: React.FC<PostListProps> = ({ data }) => {
    if (!data) return null;

    return (
        <>
            {data.map((post) => (
                <motion.div
                    variants={postAnim}
                    initial="initial"
                    animate="inView"
                    key={post.id}
                    className={styles.postItem}
                >
                    <div className={styles.postHeader}>
                        <div className={styles.postHeaderAvatar}>
                            <Image
                                src={post.author.avatarUrl}
                                alt={post.author.name}
                                fill
                                sizes="(max-width: 768px) 75vw, 35vw"
                                className={styles.postHeaderAvatarImage}
                            />
                        </div>
                        <div className={styles.postHeaderInfo}>
                            <span className={styles.postHeaderInfoName}>
                                {post.author.name}
                            </span>
                            <span className={styles.postHeaderInfoDate}>
                                {getTimeAgo(post.timestamp)}
                            </span>
                        </div>
                        <div className={styles.postHeaderActions}>
                            <More />
                        </div>
                    </div>
                    {post.bodyText && (
                        <div className={styles.postDescription}>
                            <span>{post.bodyText}</span>
                        </div>
                    )}
                    {post.imageUrl && (
                        <div className={styles.imageContainer}>
                            <Image
                                src={post.imageUrl}
                                alt={post.bodyText || 'Post image'}
                                fill
                                sizes="(max-width: 768px) 75vw, 35vw"
                            />
                        </div>
                    )}
                    <div className={styles.postStats}>
                        <div className={styles.postStatsItem}>
                            <Comment />
                            <span className={styles.postStatsItemText}>
                                {post.likeCount}
                            </span>
                        </div>
                        <div className={styles.postStatsItem}>
                            <Like />
                            <span className={styles.postStatsItemText}>
                                {post.commentCount}
                            </span>
                        </div>
                    </div>
                </motion.div>
            ))}
        </>
    );
};
