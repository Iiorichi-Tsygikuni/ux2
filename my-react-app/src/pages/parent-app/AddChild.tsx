import React, { useState } from 'react';
import { ChevronLeft } from 'lucide-react';
import {TextField} from '../../components/inputs/TextField';
import {ProcessButton} from '../../components/buttons/ProcessButton';
import {useNavigate} from "react-router-dom";

interface AddChildProps {
    onBack?: () => void;
    onAdd?: (childId: string) => void;
}

const AddChild: React.FC<AddChildProps> = ({ onBack, onAdd }) => {
    const [childId, setChildId] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const navigate = useNavigate();

    const handleBack =() =>{
        navigate(-1);
    }

    const handleAdd = async () => {
        if (childId.trim()) {
            setIsLoading(true);
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));
            onAdd?.(childId);
            setIsLoading(false);
            setChildId('');
        }
    };

    return (
        <div className="min-h-screen bg-auth from-slate-900 via-blue-900/20 to-slate-900 p-6">

            <button
                onClick={onBack}
                className="flex items-center justify-center text-[white] bg-transparent rounded-full transition-colors border-none"
            >
                <ChevronLeft className="w-6 h-6 mt-[25px]" onClick={handleBack} />
            </button>

            {/* Title */}
            <h1 className="text-[white] text-4xl font-semibold text-center mb-32 mt-[180px]">Add Child</h1>

            {/* Content */}
            <div className="w-[450px] mx-auto flex flex-col justify-between" style={{ minHeight: '50vh' }}>
                {/* Input Field */}
                <div className="relative top-[150px]">
                    <TextField
                        type="text"
                        value={childId}
                        onChange={(e) => setChildId(e.target.value)}
                        placeholder="Enter Child id or email"
                    />
                </div>

                {/* Add Button */}
                <ProcessButton
                    text="Add"
                    onClick={handleAdd}
                    loading={isLoading}
                    disabled={!childId.trim() || isLoading}
                    height="56px"
                />
            </div>

            {/* Home Indicator */}
            <div className="fixed bottom-2 left-1/2 transform -translate-x-1/2">
                <div className="w-32 h-1 bg-white/30 rounded-full"></div>
            </div>
        </div>
    );
};

export default AddChild;