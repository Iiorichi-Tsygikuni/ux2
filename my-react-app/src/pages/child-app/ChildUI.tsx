import React, { useState } from 'react';
import { Home, MessageCircle, BarChart3 } from 'lucide-react';
import { HomeChildPage } from './HomeChildPage';
import { Stats } from './Stats';
import {Requests} from "./Requests.tsx";

interface ChildUiProps {
    totalTimeLimit: number;
    initialTimeLeft: number;
}

export const ChildUi: React.FC<ChildUiProps> = ({
                                                    totalTimeLimit,
                                                    initialTimeLeft,
                                                }) => {
    const [activeTab, setActiveTab] = useState('home');

    const renderContent = () => {
        switch (activeTab) {
            case 'home':
                return <HomeChildPage totalTimeLimit={30} initialTimeLeft={10} />;
            case 'stats':
                return <Stats />;
            case 'message':
                return <Requests/>
            default:
                return <HomeChildPage totalTimeLimit={totalTimeLimit} initialTimeLeft={initialTimeLeft} />;
        }
    };

    return (
        <div className="min-h-screen bg-auth flex flex-col">
            {/* Main Content */}
            <div className="h-[920px]">
                {renderContent()}
            </div>

            {/* Bottom Navigation */}
            <div className="bg-black border-t pb-safe">
                <div className="flex justify-around items-center h-20 px-4 ]">
                    <button
                        onClick={() => setActiveTab('stats')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'stats' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <BarChart3 className="w-6 h-6" />
                        <span className="text-xs">Stats</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('home')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'home' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <Home className="w-6 h-6" />
                        <span className="text-xs">Home</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('message')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'message' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <MessageCircle className="w-6 h-6" />
                        <span className="text-xs">Message</span>
                    </button>
                </div>
            </div>
        </div>
    );
};