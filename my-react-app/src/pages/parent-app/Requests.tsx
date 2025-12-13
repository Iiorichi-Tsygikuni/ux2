import React, { useState } from 'react';
import Request from './Request.tsx';

interface RequestData {
    id: string;
    childName: string;
    requestedTime: string;
    description: string;
}

const Requests: React.FC = () => {
    const [requests, setRequests] = useState<RequestData[]>([
        {
            id: '1',
            childName: 'Ella',
            requestedTime: '30 min.',
            description: 'I was doing homework, now would like to rest'
        }
    ]);

    const handleAccept = (id: string) => {
        console.log('Accepted request:', id);
        setRequests(requests.filter(request => request.id !== id));
    };

    const handleDecline = (id: string) => {
        console.log('Declined request:', id);
        setRequests(requests.filter(request => request.id !== id));
    };

    return (
        <div className="min-h-screen bg-auth p-[24px]">
            {/* Title */}
            <h1 className="text-[white] text-[32px] font-semibold text-center mt-[60px] mb-[40px]">
                Child Requests
            </h1>

            {/* Requests List */}
            <div className="max-w-md mx-auto space-y-[16px]  w-[450px]">
                {requests.length > 0 ? (
                    requests.map((request) => (
                        <Request
                            key={request.id}
                            request={request}
                            onAccept={handleAccept}
                            onDecline={handleDecline}
                        />
                    ))
                ) : (
                    <p className="text-[white] text-center text-[16px] mt-[40px]">
                        No pending requests
                    </p>
                )}
            </div>
        </div>
    );
};

export default Requests;