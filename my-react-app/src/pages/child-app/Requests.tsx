import React from 'react';
import { ChevronRight, Plus } from 'lucide-react';
import {useNavigate} from "react-router-dom";

interface Request {
    id: number;
    title: string;
    subtitle?: string;
    status: 'Pending' | 'Rejected' | 'Accepted';
    time: string;
}

export const Requests: React.FC = () => {
    const requests: Request[] = [
        {
            id: 1,
            title: 'Extending time limit for 1:30 hour',
            status: 'Pending',
            time: '24 min.'
        },
        {
            id: 2,
            title: 'Use ',
            subtitle: 'SK-Online Casino',
            status: 'Rejected',
            time: '1 hour'
        },
        {
            id: 3,
            title: 'Download "Math-Thesis" app',
            status: 'Accepted',
            time: '2 hour'
        }
    ];

    const navigate = useNavigate();

    const handleClick = () =>{
        navigate('/request-form');
    }


    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Pending':
                return 'text-[yellow]';
            case 'Rejected':
                return 'text-[red]';
            case 'Accepted':
                return 'text-[green]';
            default:
                return 'text-white';
        }
    };

    return (
        <div className="h-[920px] flex flex-col items-center px-6">
            {/* Title */}
            <h1 className="text-[white] text-4xl font-bold mt-[150px] mb-[100px]">
                List of Requests
            </h1>

            {/* Requests List */}
            <div className="w-full max-w-md space-y-4 flex flex-col items-center justify-between gap-[10px]">
                {requests.map((request) => (
                    <div
                        key={request.id}
                        className="w-[300px] backdrop-blur-md p-5 cursor-pointer hover:bg-[grey] transition-all bg-blur border border-[white] pl-[5px]"
                        style={
                        {borderRadius:'10px'}
                        }
                    >
                        <div className="flex-1">
                            <p className="text-[white] text-base mb-2">
                                {request.title}
                                {request.subtitle && (
                                    <span className="text-[blue]">{request.subtitle}</span>
                                )}
                                {request.subtitle && ' web page'}
                            </p>
                            <p className={`text-sm font-medium ${getStatusColor(request.status)}`}>
                                Status:{request.status}
                            </p>
                        </div>
                        <div className="flex items-center gap-3 ml-4">
                            <span className="text-[white] text-base">{request.time}</span>
                            <ChevronRight className="w-5 h-5 text-[white]" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Plus Button */}
            <button className="relative top-[100px] left-[200px] w-[30px] backdrop-blur-md rounded-full flex items-center justify-center hover:bg-[lightblue] transition-all" onClick={handleClick}>
                <Plus className="w-7 h-7 text-white" />
            </button>
        </div>
    );
};