import { useState } from "react";
import { Eye } from "lucide-react";
import PatientReportModal from "../PatientReportModal.tsx";

const allAppointments = Array.from({ length: 40 }).map((_, i) => {
    const statuses = ["Complete", "Cancel", "Postpond"];
    const feeState = statuses[i % 3];
    return {
        patient: "maduka",
        doctor: "Sadun",
        nic: `90123${i}V`,
        channelNo: `${1000 + i}`,
        channelFee: `Rs. ${(500 + (i % 5) * 100).toFixed(2)}`,
        date: `2025-06-${(i % 30) + 1}`,
        time: `${9 + (i % 3)}:00 AM`,
        prescriptionId: `RX${1000 + i}`,
        drug: "Paracetamol",
        duration: "5 days",
        issueDate: `2025-06-${(i % 30) + 1}`,
        feeState,
    };
});

export default function AppointmentTable() {
    const [page, setPage] = useState(0);
    const [filterDate, setFilterDate] = useState("");
    const [showModal, setShowModal] = useState(false);

    const rowsPerPage = 5;

    const filteredAppointments = allAppointments.filter((item) =>
        filterDate ? item.date === filterDate : true
    );
    const paginatedRows = filteredAppointments.slice(
        page * rowsPerPage,
        page * rowsPerPage + rowsPerPage
    );
    const pageCount = Math.ceil(filteredAppointments.length / rowsPerPage);

    return (
        <div className="w-full lg:w-1/2 bg-white shadow p-4 flex flex-col relative">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 sm:gap-4 mb-4">
                <h2 className="text-xl font-semibold text-gray-800">
                    Appointment Overview
                </h2>
                <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="text-sm border px-3 py-2 rounded w-full sm:w-44"
                />
            </div>

            <div className="overflow-y-auto flex-grow scrollbar-thin scrollbar-thumb-indigo-400 pr-2 text-sm">
                <table className="min-w-full text-left text-xs">
                    <thead className="bg-gray-100 sticky top-0 z-10">
                    <tr>
                        {[
                            "Patient", "Doctor", "NIC", "Channel No", "Channel Fee",
                            "Schedule Date", "Schedule Time", "Prescription", "Drugs", "Duration",
                            "Issue Time", "Status", "View"
                        ].map((head) => (
                            <th key={head} className="p-2 font-medium text-primary whitespace-nowrap">{head}</th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {paginatedRows.map((row, idx) => (
                        <tr key={idx} className="border-b hover:bg-indigo-50 transition-colors">
                            <td className="p-2">{row.patient}</td>
                            <td className="p-2">{row.doctor}</td>
                            <td className="p-2">{row.nic}</td>
                            <td className="p-2">{row.channelNo}</td>
                            <td className="p-2">{row.channelFee}</td>
                            <td className="p-2">{row.date}</td>
                            <td className="p-2">{row.time}</td>
                            {["Cancel", "Postpond"].includes(row.feeState) ? (
                                <>
                                    <td className="p-2">—</td>
                                    <td className="p-2">—</td>
                                    <td className="p-2">—</td>
                                    <td className="p-2">—</td>
                                </>
                            ) : (
                                <>
                                    <td className="p-2">{row.prescriptionId}</td>
                                    <td className="p-2">{row.drug}</td>
                                    <td className="p-2">{row.duration}</td>
                                    <td className="p-2">{row.issueDate}</td>
                                </>
                            )}
                            <td className="p-2">
                                <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                                    row.feeState === "Complete"
                                        ? "bg-green-100 text-green-700"
                                        : row.feeState === "Cancel"
                                            ? "bg-red-100 text-red-700"
                                            : "bg-yellow-100 text-yellow-700"
                                }`}>
                                    {row.feeState}
                                </span>
                            </td>
                            <td className="p-2">
                                <Eye
                                    className="w-4 h-4 text-primary cursor-pointer"
                                    onClick={() => setShowModal(true)}
                                />
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <div className="mt-2 flex justify-between text-sm">
                <button
                    onClick={() => setPage((p) => Math.max(0, p - 1))}
                    disabled={page === 0}
                    className={`px-3 py-1 rounded ${
                        page === 0
                            ? "bg-gray-200 cursor-not-allowed"
                            : "bg-primary text-white"
                    }`}
                >
                    Prev
                </button>
                <span>Page {page + 1} of {pageCount}</span>
                <button
                    onClick={() => setPage((p) => Math.min(pageCount - 1, p + 1))}
                    disabled={page === pageCount - 1}
                    className={`px-3 py-1 rounded ${
                        page === pageCount - 1
                            ? "bg-gray-200 cursor-not-allowed"
                            : "bg-primary text-white"
                    }`}
                >
                    Next
                </button>
            </div>

            {showModal && <PatientReportModal onClose={() => setShowModal(false)} />}
        </div>
    );
}
