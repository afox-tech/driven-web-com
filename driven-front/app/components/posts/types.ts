export type Post = {
    id: string;
    author: {
        name: string;
        avatarUrl: string;
    };
    timestamp: string;
    bodyText: string;
    imageUrl: string;
    likeCount: number;
    commentCount: number;
};

export type PostListProps = {
    data: Post[];
};
