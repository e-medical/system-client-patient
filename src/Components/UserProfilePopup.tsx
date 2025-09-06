// components/UserProfilePopup.tsx
import { Settings, LogOut } from "lucide-react";
import { createPortal } from "react-dom";

interface UserProfilePopupProps {
    name: string;
    email: string;
    imageUrl: string;
    top: number;
    right: number;
    onSettingsClick: () => void;
    onLogoutClick: () => void;
    onClose: () => void;
}

const UserProfilePopup: React.FC<UserProfilePopupProps> = ({
                                                               name,
                                                               email,
                                                               imageUrl,
                                                               top,
                                                               right,
                                                               onSettingsClick,
                                                               onLogoutClick,
                                                               onClose,
                                                           }) => {
    return createPortal(
        <div
            style={{ top, right }}
            className="fixed bg-white rounded-2xl shadow-xl w-64 p-4 space-y-4 z-[99999] border border-gray-100"
        >
            <div className="flex items-center space-x-3">
                <img
                    src={imageUrl}
                    alt="Profile"
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                    <p className="font-semibold">{name}</p>
                    <p className="text-gray-500 text-xs">{email}</p>
                </div>
            </div>
            <hr className="border-gray-200" />
            <button
                onClick={() => {
                    onSettingsClick();
                    onClose();
                }}
                className="flex items-center space-x-2 w-full px-2 py-2 rounded-xl hover:bg-gray-100"
            >
                <Settings size={16} className="text-gray-600" />
                <span>Settings</span>
            </button>
            <button
                onClick={() => {
                    onLogoutClick();
                    onClose();
                }}
                className="flex items-center space-x-2 w-full px-2 py-2 rounded-xl hover:bg-gray-100"
            >
                <LogOut size={16} className="text-gray-700" />
                <span>Logout</span>
            </button>
        </div>,
        document.body
    );
};

export default UserProfilePopup;
