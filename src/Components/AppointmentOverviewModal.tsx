import React from 'react';
import { X, Search, Calendar } from 'lucide-react';

interface AppointmentOverviewModalProps {
    onClose: () => void;
}

const AppointmentOverviewModal: React.FC<AppointmentOverviewModalProps> = ({ onClose }) => {
    const inputClass =
        "bg-blue-50 border rounded-md px-3 py-1.5 text-sm w-full focus:outline-none";

    return (
        <div className="fixed inset-0 z-50 flex items-center  justify-center bg-black bg-opacity-80 px-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-5xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 z-10 bg-white px-8 pt-6 pb-4 border-b flex justify-between items-center">
                    <h2 className="text-xl font-semibold ">Appointment Overview</h2>
                    <button onClick={onClose}>
                        <X className="w-6 h-6 text-gray-600 hover:text-black" />
                    </button>
                </div>

                {/* Content */}
                <div className="px-8 pb-8 pt-2">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        <div>
                            <label className="block text-sm font-medium mb-1">Patient Name</label>
                            <input className={inputClass} value="Maduka Perera" readOnly autoFocus/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">NIC</label>
                            <input className={inputClass} value="981234567V" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Contact Number</label>
                            <input className={inputClass} value="+94 77 123 4567" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Address</label>
                            <input className={inputClass} value="123 Main St, Colombo" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Email Address</label>
                            <input className={inputClass} value="maduka@example.com" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Channel Number</label>
                            <input className={inputClass} value="CN-10234" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Doctor</label>
                            <div className="relative">
                                <input
                                    className={`${inputClass} pl-10`}
                                    value="Dr. Sandun Silva"
                                    readOnly
                                />
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Schedule Time</label>
                            <input className={inputClass} value="10:30 AM" readOnly/>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Schedule Date</label>
                            <div className="relative">
                                <input className={`${inputClass} pr-10`} value="2025-06-25" readOnly/>
                                <Calendar
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Channel Fee</label>
                            <div className="relative">
                                <input className={`${inputClass} pr-10`} value="3500" readOnly/>
                                <span
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">LKR</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Age</label>
                            <input className={inputClass} value="30" readOnly autoFocus/>
                        </div>


                        <div>
                            <label className="block text-sm font-medium mb-1">Status</label>
                            <select
                                className={`${inputClass} bg-blue-50 text-gray-500`}
                                value="New"
                                disabled
                            >
                                <option>New</option>
                                <option>Postpond</option>
                                <option>Cancel</option>
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppointmentOverviewModal;
