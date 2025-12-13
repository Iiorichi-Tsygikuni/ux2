interface ReportData {
    id: string;
    childName: string;
    violation: string;
    reason: string;
}

interface ReportProps {
    report: ReportData;
}

const Report: React.FC<ReportProps> = ({ report }) => {
    return (
        <div className="bg-transparent backdrop-blur-sm rounded-[20px] p-[20px] border border-[white]">
            <h3 className="text-[white] text-[24px] font-medium mb-[12px]">
                {report.childName}
            </h3>
            <p className="text-[white] text-[15px] mb-[8px]">
                {report.violation}
            </p>
            <p className="text-[15px]">
                <span className="text-[lightgrey]">Reason:</span>
                <span className="text-[yellow]">{report.reason}</span>
            </p>
        </div>
    );
};

export default Report;