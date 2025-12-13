import React, { useState } from 'react';
import { Megaphone, Mail, Users, Lock } from 'lucide-react';
import Children from "./Children.tsx";
import Reports from "./Reports.tsx";
import Requests from "./Requests.tsx";

export const ParentUI: React.FC = () => {
    const [activeTab, setActiveTab] = useState('children');

    const renderContent = () => {
        //const navigate = useNavigate();
        switch (activeTab) {
            case 'announcements':
                return (
                    <Reports/>
                );
            case 'messages':
                return (
                    <Requests/>
                );
            case 'children':
                return (
                    <Children/>
                    /*<div className="flex-1 flex items-center justify-center">
                        <p className="text-white text-2xl">Children Page - Coming Soon</p>
                    </div>*/
                );
            case 'security':
                return (
                    <div className="flex-1 flex items-center justify-center">
                        <p className="text-white text-2xl">Security - Coming Soon</p>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-auth flex flex-col">
            {/* Main Content */}
            <div className="h-[920px]">
                {renderContent()}
            </div>

            {/* Bottom Navigation */}
            <div className="bg-black border-t border-white/20 pb-safe">
                <div className="flex justify-around items-center h-20 px-4">
                    {/* Announcements */}
                    <button
                        onClick={() => setActiveTab('announcements')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'announcements' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <Megaphone className="w-6 h-6" />
                        <span className="text-xs">Reports</span>
                    </button>

                    {/* Messages */}
                    <button
                        onClick={() => setActiveTab('messages')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'messages' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <Mail className="w-6 h-6" />
                        <span className="text-xs">Messages</span>
                    </button>

                    {/* Children */}
                    <button
                        onClick={() => setActiveTab('children')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'children' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <Users className="w-6 h-6" />
                        <span className="text-xs">Children</span>
                    </button>

                    {/* Security */}
                    <button
                        onClick={() => setActiveTab('security')}
                        className={`flex flex-col items-center justify-center gap-1 transition-colors bg-transparent border-none ${
                            activeTab === 'security' ? 'text-[lightblue]' : 'text-[white]'
                        }`}
                    >
                        <Lock className="w-6 h-6" />
                        <span className="text-xs">Security</span>
                    </button>
                </div>
            </div>
        </div>
    );
};