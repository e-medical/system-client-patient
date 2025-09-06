import React, { useState } from "react";

interface Props {
    onClose: () => void;
    onApply: (date: string) => void;
}

const DateFilterModal: React.FC<Props> = ({ onClose, onApply }) => {
    const [selectedDate, setSelectedDate] = useState("");

    const handleApply = () => {
        if (selectedDate) {
            onApply(selectedDate);
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center">
            <div className="bg-white rounded-2xl p-6 w-full max-w-sm shadow-lg space-y-4">
                <div className="text-lg font-semibold border-b pb-2">Filter by Date</div>
                <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full border rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                />
                <div className="flex justify-end gap-2 pt-2">
                    <button
                        className="px-4 py-2 text-sm rounded-lg bg-gray-100 hover:bg-gray-200"
                        onClick={onClose}
                    >
                        Cancel
                    </button>
                    <button
                        className="px-4 py-2 text-sm rounded-lg bg-primary text-white hover:bg-teal-600"
                        onClick={handleApply}
                    >
                        Apply
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DateFilterModal;
