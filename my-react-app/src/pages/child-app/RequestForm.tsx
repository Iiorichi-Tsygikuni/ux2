import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import {TextField} from "../../components/inputs/TextField.tsx";
import {ProcessButton} from "../../components/buttons/ProcessButton.tsx";
import {useNavigate} from "react-router-dom";


export const RequestForm: React.FC = () => {
    const [title, setTitle] = useState('');
    const [link, setLink] = useState('');
    const [description, setDescription] = useState('');
    const [selectedParent, setSelectedParent] = useState('');
    const [loading, setLoading] = useState(false);

    const parents = [
        'Mother',
        'Father',
        'Guardian 1',
        'Guardian 2'
    ];

    const navigate = useNavigate();

    const handleBack = ()=>{
        navigate(-1);
    }

    const handleSubmit = async () => {
        if (!title || !link || !selectedParent) return;

        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            setLoading(false);
            console.log('Request sent:', { title, link, description, selectedParent });
            // Handle navigation or success message
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-auth flex flex-col px-6 ">
            {/* Header */}
            <div className="flex items-center justify-between pt-12 pb-8 mt-[50px]">
                <button className="text-[white] bg-transparent relative bottom-[40px]" onClick={handleBack}>
                    <ChevronLeft className="w-6 h-6" />
                </button>
                <h1 className="text-[white] text-2xl font-semibold absolute left-1/2 transform -translate-x-1/2">
                    Request Info
                </h1>
            </div>

            {/* Form */}
            <div className="flex flex-col justify-center gap-[4px] mt-[250px] ml-[90px] w-[450px]">
                {/* Title Input */}
                <TextField
                    placeholder="Title(required)"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />

                {/* Link Input */}
                <TextField
                    placeholder="Link(required)"
                    type="text"
                    value={link}
                    onChange={(e) => setLink(e.target.value)}
                    required
                />

                {/* Description Textarea */}
                <div className="relative">
                    <textarea
                        placeholder="Description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        maxLength={220}
                        rows={6}
                        className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/60 focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none backdrop-blur-md transition-all resize-none"
                        style={{ colorScheme: 'dark' }}
                    />
                    <span className="absolute bottom-[3px] right-[4px] text-[white] opacity-40 text-sm">
                        {description.length}/220
                    </span>
                </div>

                {/* Send to Dropdown */}
                <div className="relative">
                    <select
                        value={selectedParent}
                        onChange={(e) => setSelectedParent(e.target.value)}
                        className="w-full px-5 py-4 rounded-xl bg-white/10 border border-white/20 text-white focus:border-blue-400 focus:ring-2 focus:ring-blue-400 focus:outline-none backdrop-blur-md transition-all appearance-none cursor-pointer"
                        style={{ colorScheme: 'dark' }}
                    >
                        <option value="" disabled className="bg-gray-800">
                            Send to(required)
                        </option>
                        {parents.map((parent, index) => (
                            <option key={index} value={parent} className="bg-gray-800">
                                {parent}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-4 top-1/2 transform -translate-y-1/2 pointer-events-none">
                        <svg className="w-5 h-5 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>
            </div>

            {/* Send Button */}
            <div className="pb-8 pt-8 relative top-[150px] left-[270px]">
                <ProcessButton
                    text="Send"
                    onClick={handleSubmit}
                    disabled={!title || !link || !selectedParent}
                    loading={loading}
                    height="56px"
                    top={0}
                />
            </div>
        </div>
    );
};