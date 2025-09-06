import React, { useState } from 'react';
import { X, Search } from 'lucide-react';

interface UpdateAppointmentModalProps {
    onClose: () => void;
}

const UpdateAppointmentModal: React.FC<UpdateAppointmentModalProps> = ({ onClose }) => {
    const [form, setForm] = useState({
        name: '',
        nic: '',
        contact: '',
        address: '',
        email: '',
        channelNo: '',
        doctor: '',
        shaduletime: '',
        shaduledate: '',
        channelfee: '',
        age: '',
        status: 'New',
    });

    const inputClass =
        'border rounded-md px-3 py-1.5 text-sm w-full focus:outline-none focus:ring-[1px] focus:ring-primary';

    const handleChange = (field: string, value: string) => {
        setForm({ ...form, [field]: value });
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center  justify-center bg-black bg-opacity-80 px-2 xl:left-20">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-6xl h-[90vh] flex flex-col overflow-hidden">
                {/* Sticky Header */}
                <div className="flex justify-between items-center px-6 py-4 border-b sticky top-0 bg-white z-10 rounded-t-2xl mb-8">
                    <h2 className="text-xl font-semibold mb-1 mt-2">Update Appointment</h2>
                    <button onClick={onClose}>
                        <X className="w-6 h-6 text-gray-600 hover:text-black" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto px-6 py-4 flex-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                        <div>
                            <label className="block text-sm font-medium mb-1">Patient Name</label>
                            <input
                                className={inputClass}
                                autoFocus
                                value={form.name}
                                onChange={(e) => handleChange('name', e.target.value)}
                                placeholder="Enter patient name"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">NIC</label>
                            <input
                                className={inputClass}
                                value={form.nic}
                                onChange={(e) => handleChange('nic', e.target.value)}
                                placeholder="NIC number"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Contact Number</label>
                            <input
                                className={inputClass}
                                value={form.contact}
                                onChange={(e) => handleChange('contact', e.target.value)}
                                placeholder="+94XXXXXXXXX"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Address</label>
                            <input
                                className={inputClass}
                                value={form.address}
                                onChange={(e) => handleChange('address', e.target.value)}
                                placeholder="Address"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Email Address</label>
                            <input
                                type="email"
                                className={inputClass}
                                value={form.email}
                                onChange={(e) => handleChange('email', e.target.value)}
                                placeholder="Email"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Channel Number</label>
                            <input
                                className={inputClass}
                                value={form.channelNo}
                                onChange={(e) => handleChange('channelNo', e.target.value)}
                                placeholder="CN-XXXXX"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Doctor</label>
                            <div className="relative">
                                <input
                                    className={`${inputClass} pl-10`}
                                    value={form.doctor}
                                    onChange={(e) => handleChange('doctor', e.target.value)}
                                    placeholder="Search doctor"
                                />
                                <Search
                                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4"/>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Schedule Time</label>
                            <input
                                type="time"
                                className={inputClass}
                                value={form.shaduletime}
                                onChange={(e) => handleChange('time', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Schedule Date</label>
                            <input
                                type="date"
                                className={inputClass}
                                value={form.shaduledate}
                                onChange={(e) => handleChange('date', e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium mb-1">Channel Fee</label>
                            <div className="relative">
                                <input
                                    className={`${inputClass} pr-10`}
                                    value={form.channelfee}
                                    onChange={(e) => handleChange('fee', e.target.value)}
                                    placeholder="3500"
                                />
                                <span
                                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-sm text-gray-500">LKR</span>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Age</label>
                            <input
                                className={inputClass}
                                autoFocus
                                value={form.age}
                                onChange={(e) => handleChange('name', e.target.value)}
                                placeholder="Enter patient Age"
                            />
                        </div>


                        <div>
                            <label className="block text-sm font-medium mb-1">Status</label>
                            <select
                                className={inputClass}
                                value={form.status}
                                onChange={(e) => handleChange('status', e.target.value)}
                            >
                                <option value="New">New</option>
                                <option value="Postpond">Postpond</option>
                                <option value="Cancel">Cancel</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Divider Line and Footer Buttons */}
                <hr className="border-t border-gray-300"/>
                <div className="flex justify-end gap-4 px-6 py-4 rounded-b-2xl">
                    <button
                        onClick={onClose}
                        className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-100 text-sm font-medium"
                    >
                        Cancel
                    </button>
                    <button className="px-6 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-md text-sm font-semibold">
                        Update
                    </button>
                </div>
            </div>
        </div>
    );
};

export default UpdateAppointmentModal;
