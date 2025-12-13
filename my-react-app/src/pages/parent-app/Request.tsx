import React from 'react';

interface RequestData {
    id: string;
    childName: string;
    requestedTime: string;
    description: string;
}

interface RequestProps {
    request: RequestData;
    onAccept: (id: string) => void;
    onDecline: (id: string) => void;
}

const Request: React.FC<RequestProps> = ({ request, onAccept, onDecline }) => {
    return (
        <div className="bg-gray-800/40 backdrop-blur-sm rounded-[20px] p-[20px] border border-[white]">
            <div className="flex">
                <div className="flex flex-col">
            <h3 className="text-[white] text-[24px] font-medium mb-[12px]">
                {request.childName}
            </h3>
            <p className="text-[white] text-[15px] mb-[8px]">
                Requests : {request.requestedTime}
            </p>
                </div>
            <div className="text-[gray] text-[15px] ml-[80px] flex flex-col items-end justify-center w-[180px]">
                Description: {request.description}
            </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-[12px] justify-center mt-[20px]">
                <button
                    onClick={() => onAccept(request.id)}
                    className="bg-[green] opacity-70 hover:opacity-80 text-[white] text-[16px] font-medium px-[32px] py-[10px] rounded-[12px] transition-colors"
                >
                    Accept
                </button>
                <button
                    onClick={() => onDecline(request.id)}
                    className="bg-[red] opacity-70 hover:opacity-90 text-[white] text-[16px] font-medium px-[32px] py-[10px] rounded-[12px] transition-colors"
                >
                    Decline
                </button>
            </div>
        </div>
    );
};

export default Request;