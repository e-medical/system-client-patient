import React from 'react';
import { X } from 'lucide-react';

interface DeleteConfirmationModalProps {
    onClose: () => void;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 px-4">
            <div className="bg-white rounded-xl shadow-lg w-full max-w-sm sm:max-w-md p-6 relative text-center">
                {/* Close Icon */}
                <button onClick={onClose} className="absolute top-3 right-3 text-gray-500 hover:text-black">
                    <X className="w-5 h-5" />
                </button>

                {/* Message */}
                <p className="text-base font-semibold text-gray-800 mb-6 leading-relaxed">
                    Are Your&nbsp; Sure&nbsp; The Delete&nbsp; This ? &nbsp;Plese<br />Request The Admin.
                </p>

                {/* Buttons */}
                <div className="flex justify-center gap-4 flex-wrap">
                    <button
                        className="bg-red-600 hover:bg-red-700 text-white text-sm font-semibold py-2 px-4 rounded-md"
                    >
                        Request To Admin
                    </button>
                    <button
                        onClick={onClose}
                        className="text-red-600 border border-red-600 hover:bg-red-50 text-sm font-semibold py-2 px-4 rounded-md"
                    >
                        Cancel Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteConfirmationModal;
