import React, { useState, useEffect } from 'react';
import {Clock} from 'lucide-react';

interface HomeChildPageProps {
    totalTimeLimit: number; // Total time in minutes
    initialTimeLeft: number; // Initial time left in minutes
}

export const HomeChildPage: React.FC<HomeChildPageProps> = ({
                                                                totalTimeLimit,
                                                                initialTimeLeft
                                                            }) => {
    const [timeLeft, setTimeLeft] = useState(initialTimeLeft * 60); // Convert to seconds
/*    const [activeTab, setActiveTab] = useState('home');*/

    useEffect(() => {
        if (timeLeft > 0) {
            const timer = setInterval(() => {
                setTimeLeft((prev) => Math.max(0, prev - 1));
            }, 1000);
            return () => clearInterval(timer);
        }
    }, [timeLeft]);

    const totalTimeInSeconds = totalTimeLimit * 60;
    const progress = ((totalTimeInSeconds - timeLeft) / totalTimeInSeconds) * 100;

    // Format time display
    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        if (mins > 0) {
            return `${mins} min ${secs} sek.`;
        }
        return `${secs} sek.`;
    };

    return (
        <div className="h-[920px] bg-auth flex flex-col">
            {/* Main Content */}
            <div className="flex-1 flex flex-col items-center px-6">
                {/* Title */}
                <h1 className="text-[white] opacity-70 text-4xl font-bold mb-[60px] mt-[300px]">
                    Time credit left
                </h1>

                {/* Progress Bar */}
                <div className="w-full max-w-[300px] mb-[25px]">
                    <div className="h-[8px] bg-[white] rounded-full overflow-hidden">
                        <div
                            className="h-[7px] ml-[.5px] mt-[.5px] bg-ocklch opacity-50 transition-all rounded-full duration-1000 ease-linear"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                {/* Icon */}
                <div className="mb-4">
                    <div className="w-12 h-12 bg-[transparent] rounded-lg flex items-center justify-center">
                        <Clock className="w-8 h-8 text-gray-800 text-[white] opacity-70" />
                    </div>
                </div>

                {/* Time Display */}
                <p className="text-[white] text-xl font-medium">
                    {formatTime(timeLeft)}
                </p>
            </div>

            {/* Bottom Navigation */}
           {/* */}
        </div>
    );
};