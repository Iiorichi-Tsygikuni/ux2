import {useState} from "react";
import Child from "./Child.tsx";
import {UserPlus} from "lucide-react";
import {useNavigate} from "react-router-dom";

interface ChildData {
    id: string;
    name: string;
    rulesViolation: number;
}

const Children: React.FC = () => {
    const [children, setChildren] = useState<ChildData[]>([
        { id: '1', name: 'Eric', rulesViolation: 2 },
        { id: '2', name: 'Ella', rulesViolation: 0 }
    ]);

    const handleSettings = (id: string) => {
        console.log('Settings clicked for child:', id);
    };

    const handleDelete = (id: string) => {
        setChildren(children.filter(child => child.id !== id));
    };

    const navigate = useNavigate();

    const handleAddChild = () => {
        navigate("/add-child");
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900/20 to-slate-900 p-6">
            {/* Status Bar */}
            <div className="flex justify-between items-center text-white text-sm mb-8">
                <div className="flex items-center gap-1">
                    <div className="flex flex-col gap-0.5">
                        <div className="w-4 h-1 bg-white rounded-full"></div>
                        <div className="w-4 h-1 bg-white rounded-full"></div>
                        <div className="w-4 h-1 bg-white rounded-full"></div>
                        <div className="w-3 h-1 bg-white/50 rounded-full"></div>
                    </div>

                </div>
            </div>

            {/* Title */}
            <h1 className="text-[white] opacity-60 text-4xl font-semibold text-center mb-8 mt-[120px]">Children</h1>

            {/* Children List */}
            <div className="mx-auto">
                {children.map(child => (
                    <Child
                        key={child.id}
                        child={child}
                        onSettings={handleSettings}
                        onDelete={handleDelete}
                    />
                ))}
            </div>

            {/* Add Button */}
            <button
                onClick={handleAddChild}
                className="fixed top-[650px] left-[550px] w-[50px] h-[50px] bg-[grey] rounded-full flex items-center justify-center shadow-lg hover:bg-[blue] transition-colors"
            >
                <UserPlus className="w-6 h-6 text-white" />
            </button>
        </div>
    );
};

export default Children;