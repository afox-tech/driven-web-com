import React from 'react';

interface RightCaretProps {
    color?: string;
}

export const RightCaret = ({ color = 'white' }: RightCaretProps) => {
    return (
        <svg
            width="100%"
            height="100%"
            viewBox="0 0 19 22"
            fill={color}
            xmlns="http://www.w3.org/2000/svg"
            style={{ width: '1em', height: '1em' }}
        >
            <path d="M18.4111 11.1685L0.411133 21.5608V0.776152L18.4111 11.1685Z" />
        </svg>
    );
};
