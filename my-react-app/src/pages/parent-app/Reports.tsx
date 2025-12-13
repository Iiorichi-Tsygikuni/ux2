import React from 'react';
import Report from './Report.tsx';


interface ReportData {
    id: string;
    childName: string;
    violation: string;
    reason: string;
}


const Reports: React.FC = () => {
    const reports: ReportData[] = [
        {
            id: '1',
            childName: 'Eric',
            violation: 'Exceeded time limit for 30 min.',
            reason: 'Visited YouTube'
        },
        {
            id: '2',
            childName: 'Ella',
            violation: 'Exceeded time limit for 15 min.',
            reason: 'Visited ("Math-Thesis" app)'
        }
    ];

    return (
        <div className="min-h-screen bg-auth p-[24px]">
            {/* Title */}
            <h1 className="text-[white] text-[32px] font-semibold text-center mt-[60px] mb-[40px]">
                Child Reports
            </h1>

            {/* Reports List */}
            <div className="max-w-md mx-auto space-y-[16px] w-[350px]">
                {reports.map((report) => (
                    <Report key={report.id} report={report} />
                ))}
            </div>
        </div>
    );
};

export default Reports;