import {useState} from 'react';

interface ChooseButtonProps {
    onClick: () => void;
    selected: boolean;
    icon: React.ReactNode;
    label: string;
}

export const ChooseButton: React.FC<ChooseButtonProps> = ({
                                                              onClick,
                                                              selected,
                                                              icon,
                                                              label,
                                                          }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`
        w-[150px]
        h-[150px]
        mb-[15px]
        rounded-[20px] flex flex-col items-center justify-center
        duration-300
        backdrop-blur-lg
        transition-all
        outline-none
        focus:outline-none
        ${selected ? 'ring-2 ring-blue-400/50' : ''}
      `}
            style={{
                backgroundColor: selected
                    ? 'rgba(255, 255, 255, 0.6)'
                    : isHovered
                        ? 'rgba(255, 255, 255, 0.2)'
                        : 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                outline: 'none',
            }}
        >
            <div className="mb-4">
                {icon}
            </div>
            <span className="text-base font-normal !text-white/90">{label}</span>
        </button>
    );
};