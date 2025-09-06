import React, { useEffect, useState } from "react";
import { GeneralReportService, type GeneralReport } from "../Services/GeneralReportService.ts";

interface Props {
    patientId: string;
}

const GeneralReportCards: React.FC<Props> = ({ patientId }) => {
    const [report, setReport] = useState<GeneralReport | null>(null);

    useEffect(() => {
        const fetchReport = async () => {
            try {
                const data = await GeneralReportService.getGeneralReports(patientId);
                if (data) {
                    setReport(data);
                }
            } catch (error) {
                console.error("Error fetching general report:", error);
            }
        };

        if (patientId) fetchReport();
    }, [patientId]);

    if (!report) {
        return <div className="text-center text-gray-500">No data available</div>;
    }

    const reportItems = [
        { label: "Heart Rate (HR)", value: report.heartRate },
        { label: "Blood Pressure (BP)", value: report.bloodPressure },
        { label: "Body Mass Index (BMI)", value: report.bodyMassIndex },
        { label: "Blood Sugar (Glucose)", value: report.bloodSugar },
        { label: "Weight", value: report.weight },
        { label: "Height", value: report.height },
    ];

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
            {reportItems.map((item, idx) => (
                <div
                    key={idx}
                    className="bg-white shadow-md border rounded-lg p-4 text-center"
                >
                    <div className="text-2xl font-bold text-primary mb-1">
                        {item.value || "--"}
                    </div>
                    <div className="text-gray-700 font-medium">{item.label}</div>
                </div>
            ))}
        </div>
    );
};

export default GeneralReportCards;
