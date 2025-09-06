import React, { useEffect, useState } from "react";
import { Eye, Pencil, Trash2, Filter, Search } from "lucide-react";
import Pagination from "@mui/material/Pagination";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import DateFilterModal from "../Components/FilterModal.tsx";
import AppointmentOverviewModal from "../Components/AppointmentOverviewModal.tsx";
import CreateAppointmentModal from "../Components/CreateAppointmentModal.tsx";
import UpdateAppointmentModal from "../Components/UpdateAppointmentModal.tsx";
import DeleteConfirmationModal from "../Components/DeleteConfirmationModal.tsx";

interface Appointment {
    nic: string;
    name: string;
    contact: string;
    channelnumber: string;
    verifiedBy: string;
    doctor: string;
    time: string;
    date: string;
    status: "Cancel" | "Complete" | "Postponed" | "New";
}

const ITEMS_PER_PAGE = 5;

const theme = createTheme({
    palette: {
        primary: { main: "#579B93" },
    },
});

const getStatusStyle = (status: string) => {
    switch (status) {
        case "Cancel": return "bg-red-100 text-red-500";
        case "Complete": return "bg-green-100 text-green-600";
        case "Postponed": return "bg-yellow-100 text-yellow-700";
        case "New": return "bg-cyan-100 text-cyan-700";
        default: return "";
    }
};

const AppointmentsPage: React.FC = () => {
    const [loading, setLoading] = useState(true);
    const [appointments, setAppointments] = useState<Appointment[]>([]);
    const [filteredAppointments, setFilteredAppointments] = useState<Appointment[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
    const [isOverviewModalOpen, setIsOverviewModalOpen] = useState(false);
    const [isCreateModelOpen, setIsCreateModelOpen]=useState( false);
    const [isUpdateModelOpen, setIsUpdateModelOpen] = useState(false)
    const [isDeleteModelOpen, setIsDeleteModelOpen] = useState(false)

    const paginatedAppointments = filteredAppointments.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    useEffect(() => {
        setTimeout(() => {
            const data: Appointment[] = [
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 567 890",
                    channelnumber: "02",
                    verifiedBy: "Hansaka",
                    doctor: "Sadun Perera",
                    time: "3:40PM",
                    date: "2025/02/18",
                    status: "Cancel",
                },
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 5678 567",
                    channelnumber: "03",
                    verifiedBy: "hasika",
                    doctor: "W.Fernando",
                    time: "8:40AM",
                    date: "2025/02/18",
                    status: "Complete",
                },
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 5678 567",
                    channelnumber: "03",
                    verifiedBy: "hasika",
                    doctor: "W.Fernando",
                    time: "8:40AM",
                    date: "2025/02/18",
                    status: "Postponed",
                },
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 5678 567",
                    channelnumber: "03",
                    verifiedBy: "hasika",
                    doctor: "W.Fernando",
                    time: "8:40AM",
                    date: "2025/02/18",
                    status: "New",
                },
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 1111 222",
                    channelnumber: "04",
                    verifiedBy: "kamal",
                    doctor: "Dr Lahiru",
                    time: "11:00AM",
                    date: "2025/02/19",
                    status: "Complete",
                },
                {
                    nic: "980442063v",
                    name: "Mr Sadun Perera",
                    contact: "+94 3333 444",
                    channelnumber: "05",
                    verifiedBy: "nuwan",
                    doctor: "Dr Silva",
                    time: "1:00PM",
                    date: "2025/02/20",
                    status: "Postponed",
                },
            ];
            setAppointments(data);
            setFilteredAppointments(data);
            setLoading(false);
        }, 1000);
    }, []);

    const handleFilterByDate = (date: string) => {
        const result = appointments.filter((item) => item.date === date);
        setFilteredAppointments(result);
        setCurrentPage(1);
        setIsFilterModalOpen(false);
    };

    return (
        <div className="p-6 font-poppins bg-white">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 w-full">
                <h1 className="text-xl font-semibold text-gray-800">Patients Overview</h1>
                <div className="flex-1 flex justify-center min-w-[200px]">
                    <div className="relative w-full max-w-sm">
                        <input
                            type="text"
                            placeholder="Search NIC Number"
                            className="pl-10 focus:outline-none focus:ring-[0.5px] focus:ring-primary focus:border-primary pr-3 py-2 border border-gray-300 rounded-lg  text-sm w-full"
                        />
                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500" />
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <button className="bg-primary text-white px-4 py-2 rounded-lg text-sm hover:bg-teal-600 shadow-sm" onClick={() => setIsCreateModelOpen(true)}>
                        + Add New
                    </button>
                    <button
                        className="bg-white border px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-100 shadow-sm"
                        onClick={() => setIsFilterModalOpen(true)}
                    >
                        <Filter className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-auto bg-white rounded-xl shadow">
                <table className="min-w-full text-sm">
                    <thead className="bg-gray-100 text-gray-700 font-medium">
                    <tr>
                        <th className="px-4 py-3 text-left">NIC</th>
                        <th className="px-4 py-3 text-left">Patient Name</th>
                        <th className="px-4 py-3 text-left">Contact</th>
                        <th className="px-4 py-3 text-left">CN</th>
                        <th className="px-4 py-3 text-left">Verified By</th>
                        <th className="px-4 py-3 text-left">Doctor</th>
                        <th className="px-4 py-3 text-left">Time</th>
                        <th className="px-4 py-3 text-left">Date</th>
                        <th className="px-4 py-3 text-left">Status</th>
                        <th className="px-4 py-3 text-left">Actions</th>
                    </tr>
                    </thead>
                    <tbody>
                    {loading
                        ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => (
                            <tr key={i} className="border-t animate-pulse">
                                {Array.from({ length: 10 }).map((_, j) => (
                                    <td key={j} className="px-4 py-3">
                                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                                    </td>
                                ))}
                            </tr>
                        ))
                        : paginatedAppointments.map((item, index) => (
                            <tr key={index} className="border-t hover:bg-gray-50 transition">
                                <td className="px-4 py-3">{item.nic}</td>
                                <td className="px-4 py-3">{item.name}</td>
                                <td className="px-4 py-3">{item.contact}</td>
                                <td className="px-4 py-3">{item.channelnumber}</td>
                                <td className="px-4 py-3 capitalize">{item.verifiedBy}</td>
                                <td className="px-4 py-3">{item.doctor}</td>
                                <td className="px-4 py-3">{item.time}</td>
                                <td className="px-4 py-3">{item.date}</td>
                                <td className="px-4 py-3">
                                          <span
                                              className={`text-xs font-semibold px-3 py-1 rounded-full ${getStatusStyle(item.status)}`}
                                          >
                                              {item.status}
                                          </span>
                                </td>
                                <td className="px-4 py-3">
                                    <div className="flex gap-3">
                                        <Eye
                                            className="w-4 h-4 text-primary hover:text-gray-700 cursor-pointer"
                                            onClick={() => setIsOverviewModalOpen(true)}
                                        />
                                        <Pencil className="w-4 h-4 text-gray-700 hover:text-blue-800 cursor-pointer"
                                                onClick={() => setIsUpdateModelOpen(true)}
                                        />
                                        <Trash2 className="w-4 h-4 text-red-500 hover:text-red-700 cursor-pointer"
                                                onClick={() => setIsDeleteModelOpen(true)}
                                        />
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {!loading && (
                <div className="flex justify-end mt-6">
                    <ThemeProvider theme={theme}>
                        <Pagination
                            count={Math.ceil(filteredAppointments.length / ITEMS_PER_PAGE)}
                            page={currentPage}
                            onChange={(_, value) => setCurrentPage(value)}
                            color="primary"
                            shape="rounded"
                        />
                    </ThemeProvider>
                </div>
            )}

            {/* Modals */}
            {isFilterModalOpen && (
                <DateFilterModal onClose={() => setIsFilterModalOpen(false)} onApply={handleFilterByDate} />
            )}
            {isOverviewModalOpen && (
                <AppointmentOverviewModal onClose={() => setIsOverviewModalOpen(false)} />
            )}
            {isCreateModelOpen && (
                <CreateAppointmentModal onClose={() => setIsCreateModelOpen(false)} />
                )}
            {isUpdateModelOpen && (
                <UpdateAppointmentModal onClose={() => setIsUpdateModelOpen(false)} />
                )}
            {isDeleteModelOpen && (
                <DeleteConfirmationModal onClose={() => setIsDeleteModelOpen(false)}/>
            )}
        </div>
    );
};

export default AppointmentsPage;
