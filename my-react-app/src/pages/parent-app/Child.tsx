import {Settings, Trash2} from "lucide-react";

interface ChildData {
    id: string;
    name: string;
    rulesViolation: number;
}

interface ChildProps {
    child: ChildData;
    onSettings: (id: string) => void;
    onDelete: (id: string) => void;
}

const Child: React.FC<ChildProps> = ({ child, onSettings, onDelete }) => {
    
    return (
        <div className="flex items-center justify-center">
            <div className="rounded-2xl p-6 mb-4 bg-[grey] w-[350px] opacity-40 border round-box">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-2xl font-medium ml-[10px]">{child.name}</h3>
                    <button
                        onClick={() => onSettings(child.id)}
                        className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center hover:bg-gray-700 transition-colors"
                    >
                        <Settings className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
                <div className="flex items-center justify-between">
                    <p className="text-gray-400 text-base ml-[10px]">
                        Rules violation amount: {child.rulesViolation}
                    </p>
                    <button
                        onClick={() => onDelete(child.id)}
                        className="w-10 h-10 rounded-full bg-gray-700/50 flex items-center justify-center hover:bg-gray-700 transition-colors"
                    >
                        <Trash2 className="w-5 h-5 text-gray-400" />
                    </button>
                </div>
            </div>
        </div>
        
    );
};

export default Child;