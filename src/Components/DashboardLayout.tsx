import { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Outlet } from 'react-router-dom';
import Logo from '../../public/Assets/logo.webp';
import avatar from '../../public/Assets/avtar.jpg';
import UserProfilePopup from '../Components/UserProfilePopup.tsx';
import { AuthService } from '../Services/authService.ts';

const navItems = [
    { text: 'Dashboard', path: '/dashboard', icon: 'dashboard' },
    { text: 'Appointments', path: '/appointments', icon: 'event' },
    { text: 'Health Reports', path: '/health-reports', icon: 'health_and_safety' },
    { text: 'Settings', path: '/settings', icon: 'settings' },
];

const getBreadcrumbTitle = (pathname: string | string[]) => {
    if (pathname.includes('/appointments')) return 'Appointments';
    if (pathname.includes('/health-reports')) return 'Health Reports';
    if (pathname.includes('/settings')) return 'Settings';
    return 'Patient Overview';
};

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const breadcrumbTitle = getBreadcrumbTitle(location.pathname);

    const [popupOpen, setPopupOpen] = useState(false);
    const [popupCoords, setPopupCoords] = useState({ top: 0, right: 0 });
    const avatarRef = useRef<HTMLDivElement | null>(null);

    const [user, setUser] = useState<{ name: string; email: string } | null>(null);

    useEffect(() => {
        const userData = AuthService.getUser();
        if (userData) {
            const fullName = `${userData.firstName || ''} ${userData.lastName || ''}`.trim();
            setUser({
                name: fullName,
                email: userData.adminEmail || '',
            });
        }
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (avatarRef.current && !avatarRef.current.contains(e.target as Node)) {
                setPopupOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="flex min-h-screen h-dvh font-[Poppins] bg-gray-100 text-gray-900 relative">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`fixed lg:static z-50 lg:z-10 top-0 left-0 h-screen w-64 lg:w-20 bg-white text-white transform transition-transform duration-300 ease-in-out
                ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
            >
                <div className="flex items-center justify-center h-16 border-b border-gray-200">
                    <img src={Logo} alt="Logo" className="h-[30px] w-auto" />
                </div>

                <nav className="flex flex-col py-6 px-4 lg:px-2 gap-5">
                    {navItems.map(({ text, path, icon }) => {
                        const isActive = location.pathname === path;
                        return (
                            <div key={text} className="group relative">
                                <button
                                    onClick={() => {
                                        navigate(path);
                                        setSidebarOpen(false);
                                    }}
                                    className={`flex items-center gap-3 w-full px-3 py-2 rounded-lg transition-all duration-150 ease-in-out
                                        ${isActive ? 'bg-gray-100 text-white' : 'hover:bg-gray-100'}
                                        lg:justify-center`}
                                    aria-label={text}
                                >
                                    <span className="material-icons text-primary text-lg">{icon}</span>
                                    <span className="lg:hidden text-primary">{text}</span>
                                </button>
                                <span
                                    className="hidden lg:group-hover:block absolute left-full top-1/2 -translate-y-1/2 ml-3
                                    bg-black text-white text-xs px-2 py-1 rounded shadow-lg z-50 whitespace-nowrap"
                                    role="tooltip"
                                >
                                    {text}
                                </span>
                            </div>
                        );
                    })}
                </nav>
            </aside>

            <div className="flex flex-col flex-1 min-w-0 z-0">
                <header className="flex justify-between items-center bg-white shadow px-4 sm:px-6 h-16 z-0">
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setSidebarOpen(true)}
                            className="lg:hidden text-orange-600"
                            aria-label="Open sidebar"
                        >
                            <span className="material-icons">menu</span>
                        </button>
                        <span className="text-xs sm:text-sm md:text-base font-medium text-gray-600 truncate">
                            Dashboard <span className="mx-1 text-gray-400">{'>'}</span> {breadcrumbTitle}
                        </span>
                    </div>
                    <div className="relative" ref={avatarRef}>
                        <div
                            className="flex items-center gap-2 sm:gap-3 cursor-pointer"
                            onClick={(e) => {
                                const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
                                setPopupCoords({
                                    top: rect.bottom + 8,
                                    right: window.innerWidth - rect.right,
                                });
                                setPopupOpen((prev) => !prev);
                            }}
                        >
                            <img
                                src={avatar}
                                alt="User Avatar"
                                className="w-8 h-8 sm:w-10 sm:h-10 rounded-full object-cover"
                            />
                            <div className="hidden sm:block">
                                <p className="text-sm font-medium">{user?.name || 'Guest'}</p>
                                <p className="text-xs text-gray-500">{user?.email || ''}</p>
                            </div>
                        </div>
                        {popupOpen && (
                            <UserProfilePopup
                                name={user?.name || 'Guest'}
                                email={user?.email || ''}
                                imageUrl={avatar}
                                top={popupCoords.top}
                                right={popupCoords.right}
                                onSettingsClick={() => navigate('/settings')}
                                onLogoutClick={() => navigate('/logout')}
                                onClose={() => setPopupOpen(false)}
                            />
                        )}
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 relative z-0">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
