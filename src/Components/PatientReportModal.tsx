import React, { useState } from "react";
import { ChevronRight, ChevronDown } from "lucide-react";

const PatientReportModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const [showInvoice, setShowInvoice] = useState(false);
    const [showHealthHistory, setShowHealthHistory] = useState(false);
    const [showPrescriptionNote, setShowPrescriptionNote] = useState(false);

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 p-2">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-2xl h-[90vh] flex flex-col">
                {/* Header */}
                <div className="flex justify-between items-center border-b p-4 sticky top-0 bg-white z-10 rounded-t-xl">
                    <h2 className="text-lg font-semibold font-poppins">Basic Patients Details</h2>
                    <button className="text-gray-500 hover:text-gray-700 text-xl" onClick={onClose}>
                        &times;
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto p-4 space-y-6">
                    {/* Patient Info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-10">
                        <div>
                            <label className="text-sm font-medium font-poppins">Patient Name:</label>
                            <div className="mt-1 text-sm font-poppins text-primary">M Madusha Anuhska</div>
                        </div>
                        <div>
                            <label className="text-sm font-medium font-poppins">Doctor Name:</label>
                            <div className="mt-1 text-sm font-poppins text-primary">Sadun Perera</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">Shadule Date:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">2023/10/15</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">Shadule Time:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">8:00 PM</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">NIC:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">982304589V</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">Prescription ID:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">Rx982340</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">Channel Fee:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">Rs 3500.00</div>
                        </div>
                        <div>
                            <label className="text-sm font-poppins font-medium">Drugs Issue Time:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">9:00PM</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Drugs Issue By:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">Sadun(P)</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Channel Number:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">CN-200</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Age:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">35</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Address:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">740 B, Panadura</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Email Address:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">abc@gmail.com</div>
                        </div>
                        <div>
                            <label className="text-sm  font-poppins font-medium">Contact Number:</label>
                            <div className="mt-1 font-poppins text-primary text-sm">+94 7617 58313</div>
                        </div>
                    </div>

                    {/* Prescription Overview */}
                    <div className="space-y-4">
                        <div onClick={() => setShowPrescriptionNote(!showPrescriptionNote)}
                             className="flex justify-between items-center cursor-pointer">
                            <h3 className="text-md font-semibold font-poppins">Prescription Overview</h3>
                            {showPrescriptionNote ? (
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                            ) : (
                                <ChevronRight className="w-5 h-5 text-gray-500" />
                            )}
                        </div>

                        {/* Collapsible note (invoice-style) */}
                        {showPrescriptionNote && (
                            <div className="border border-dashed rounded-md p-4 text-sm text-center text-gray-500 font-poppins">
                                No additional prescription notes available.
                                <div className="text-xs mt-1">Click to view full prescription overview document</div>
                            </div>
                        )}

                        {/* Always visible drug info */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
                            {[
                                { label: "Brand Name", value: "Vitamin C Tablets" },
                                { label: "Drug Name", value: "C Tablets" },
                                { label: "Strength (Ml/g)", value: "500mg" },
                                { label: "Dose Form (T/C/S)", value: "1 (T)" },
                                { label: "Duration", value: "7 days" },
                                { label: "Frequency", value: "3 times a day" }
                            ].map((item, index) => (
                                <div key={index}>
                                    <label className="text-sm font-medium font-poppins">{item.label}</label>
                                    <input
                                        className="mt-1 bg-blue-50 font-poppins font-light w-full border rounded-md px-3 py-2 text-sm pointer-events-none"
                                        value={item.value}
                                        readOnly
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Invoice Overview */}
                    <div className="space-y-4">
                        <div onClick={() => setShowInvoice(!showInvoice)} className="flex justify-between items-center cursor-pointer">
                            <h3 className="text-md font-semibold font-poppins">Invoice Overview</h3>
                            {showInvoice ? (
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                            ) : (
                                <ChevronRight className="w-5 h-5 text-gray-500" />
                            )}
                        </div>
                        {showInvoice && (
                            <div className="border border-dashed rounded-md p-4 text-sm text-center text-gray-500 font-poppins">
                                Invoice PDF/Image will be displayed here
                                <div className="text-xs mt-1">Click to view full invoice overview document</div>
                            </div>
                        )}
                    </div>

                    {/* Health History */}
                    <div className="space-y-4">
                        <div onClick={() => setShowHealthHistory(!showHealthHistory)} className="flex justify-between items-center cursor-pointer">
                            <h3 className="text-md font-semibold font-poppins">Health History</h3>
                            {showHealthHistory ? (
                                <ChevronDown className="w-5 h-5 text-gray-500" />
                            ) : (
                                <ChevronRight className="w-5 h-5 text-gray-500" />
                            )}
                        </div>
                        {showHealthHistory && (
                            <div className="border border-dashed rounded-md p-4 text-sm text-center text-gray-500 font-poppins">
                                Health History PDF/Image will be displayed here
                                <div className="text-xs mt-1">Click to view full health history document</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end space-x-3 p-4 border-t bg-white rounded-b-xl">
                    <button
                        className="px-4 py-2 rounded-md text-sm border font-poppins border-gray-300 hover:bg-gray-100"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button className="px-4 py-2 rounded-md text-white bg-teal-600 font-poppins hover:bg-teal-700 text-sm">
                        Print Report
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PatientReportModal;
