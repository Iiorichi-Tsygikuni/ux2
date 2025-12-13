import React from 'react';

export const Stats: React.FC = () => {
    return (
        <div className="flex-1 flex flex-col items-center justify-start px-6">
            {/* Title */}
            <h1 className="text-[white] text-4xl font-bold mt-[150px] mb-[150px]">
                Most time spend in
            </h1>

            {/* Chart Container */}
            <div className="w-full w-[500px] backdrop-blur-md rounded-3xl p-8 flex flex-row items-center justify-center">
                {/* Chart Image Placeholder */}
                <div className="w-[300px] h-64 ">
                    <img
                        src="/public/charts.png"
                        alt="Usage Statistics Chart"
                        className="w-full h-full object-contain"
                    />
                </div>
            </div>
        </div>
    );
};