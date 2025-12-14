import React from 'react';

interface ProcessButtonProps {
    text: string;
    onClick?: () => void;
    type?: 'button' | 'submit' | 'reset';
    disabled?: boolean;
    loading?: boolean;
    height?: string;
    top?: number;
}

export const ProcessButton: React.FC<ProcessButtonProps> = ({
                                                                text,
                                                                onClick,
                                                                type = 'button',
                                                                disabled = false,
                                                                loading = false,
                                                                height = '56px',
                                                                top = '32px',
                                                            }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className="w-full max-w-[150px] mx-auto rounded-[14px] bg-sign-btn-gradient text-white text-lg font-medium shadow-sign-btn transition-opacity hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ height, marginTop: top, color: 'white' }}
        >
            {loading ? `${text}...` : text}
        </button>
    );
};