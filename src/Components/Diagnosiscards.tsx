import React, { useEffect, useState } from "react";
import { FileText, Download } from "lucide-react";
import { diagnosiscardsService } from "../Services/diagnosiscardsService.ts"; // Adjust path as needed
import { useParams } from "react-router-dom";

interface DiagnosisReport {
    date: string;
    pdfUrl: string;
}

const Diagnosiscards: React.FC = () => {
    const [reports, setReports] = useState<DiagnosisReport[]>([]);
    const { id } = useParams(); // assumes route contains patient id like /patients/:id

    useEffect(() => {
        const fetchReports = async () => {
            try {
                if (!id) return;

                const response = await diagnosiscardsService.getDiagnosisCards(id, {});
                if (Array.isArray(response)) {
                    const mappedReports = response.map((item: any) => ({
                        date: item.issuedDate,
                        pdfUrl: item.diagnosisCardUrl,
                    }));
                    setReports(mappedReports);
                }
            } catch (error) {
                console.error("Failed to fetch diagnosis cards:", error);
            }
        };

        fetchReports();
    }, [id]);

    const handleDownload = async (url: string, fileName: string) => {
        try {
            const response = await fetch(url, { mode: "cors" });
            const blob = await response.blob();
            const blobUrl = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(blobUrl);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Download failed. Try again or check server CORS settings.");
        }
    };

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
            {reports.map((item, idx) => (
                <div key={idx} className="flex flex-col items-center">
                    <div className="w-full h-32 border-2 border-dotted border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 text-blue-600 text-sm">
                        <FileText className="w-5 h-5 text-primary" />
                        <a
                            href={item.pdfUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline text-primary"
                        >
                            View Report
                        </a>
                        <button
                            onClick={() =>
                                handleDownload(item.pdfUrl, `diagnosis-${item.date}.pdf`)
                            }
                            className="text-xs text-gray-500 hover:underline flex items-center gap-1"
                        >
                            <Download className="w-4 h-4" />
                            Download
                        </button>
                    </div>
                    <div className="mt-2 text-xs text-gray-500 text-center">
                        <p>Date: {item.date}</p>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default Diagnosiscards;
