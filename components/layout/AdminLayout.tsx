
import React, { ReactNode, useContext, useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    LayoutDashboard, Users, CalendarOff, LogOut, LifeBuoy,
    Menu, X, Settings, Moon, Sun, ChevronUp, ChevronDown
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { DataContext } from '../../context/DataContext';
import { useTheme } from '../../context/ThemeContext';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
}

const AdminSidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar }) => {
    const auth = useContext(AuthContext);
    const dataContext = useContext(DataContext);
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [isSettingsOpen, setIsSettingsOpen] = useState(false);

    const systemSettings = dataContext?.systemSettings;

    const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
        `flex items-center px-4 py-3 mt-2 text-gray-600 dark:text-gray-300 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-700 dark:hover:text-white ${isActive ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200' : ''
        }`;

    return (
        <>
            {/* Mobile Overlay */}
            <div
                className={`fixed inset-0 z-20 transition-opacity bg-black opacity-50 lg:hidden ${isOpen ? 'block' : 'hidden'}`}
                onClick={toggleSidebar}
            ></div>

            <aside
                className={`fixed inset-y-0 left-0 z-30 transition-all duration-500 ease-in-out bg-white dark:bg-gray-800 border-r dark:border-gray-700 lg:relative
                ${isOpen ? 'translate-x-0 lg:w-64' : '-translate-x-full lg:translate-x-0 lg:w-0 lg:overflow-hidden'}`}
            >
                <div className={`flex items-center justify-between px-4 py-6 ${!isOpen ? 'lg:hidden' : ''}`}>
                    <a href="#" className="flex items-center gap-2">
                        {systemSettings?.companyLogo ? (
                            <img src={systemSettings.companyLogo} alt="Logo" className="w-8 h-8 rounded" />
                        ) : (
                            <Users className="w-8 h-8 text-primary" />
                        )}
                        <span className='text-2xl font-bold text-gray-800 dark:text-white'>
                            {systemSettings?.companyName || 'TeamTrack'}
                        </span>
                    </a>
                    <button onClick={toggleSidebar} className="lg:hidden text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-col justify-between flex-1 mt-6">
                    <nav className="px-2">
                        <NavLink to="/admin" end className={navLinkClasses}>
                            <LayoutDashboard className="w-5 h-5" />
                            <span className="mx-4 font-medium">Dashboard</span>
                        </NavLink>
                        <NavLink to="/admin/employees" className={navLinkClasses}>
                            <Users className="w-5 h-5" />
                            <span className="mx-4 font-medium">Employees</span>
                        </NavLink>
                        <NavLink to="/admin/leaves" className={navLinkClasses}>
                            <CalendarOff className="w-5 h-5" />
                            <span className="mx-4 font-medium">Leave Requests</span>
                        </NavLink>
                        <NavLink to="/admin/tickets" className={navLinkClasses}>
                            <LifeBuoy className="w-5 h-5" />
                            <span className="mx-4 font-medium">Support Tickets</span>
                        </NavLink>
                        <NavLink to="/admin/settings" className={navLinkClasses}>
                            <Settings className="w-5 h-5" />
                            <span className="mx-4 font-medium">System Settings</span>
                        </NavLink>
                    </nav>

                    <div className="px-2 pb-6 mt-auto">
                        <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                            <button
                                onClick={() => setIsSettingsOpen(!isSettingsOpen)}
                                className="flex items-center justify-between w-full px-4 py-3 text-gray-600 dark:text-gray-300 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                            >
                                <div className="flex items-center">
                                    <Settings className="w-5 h-5" />
                                    <span className="mx-4 font-medium">Settings</span>
                                </div>
                                {isSettingsOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronUp className="w-4 h-4" />}
                            </button>

                            {isSettingsOpen && (
                                <div className="mt-2 ml-4 space-y-2">
                                    <button
                                        onClick={toggleTheme}
                                        className="flex items-center w-full px-4 py-2 text-sm text-gray-600 dark:text-gray-400 transition-colors duration-300 transform rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
                                    >
                                        {theme === 'light' ? <Moon className="w-4 h-4 mr-3" /> : <Sun className="w-4 h-4 mr-3" />}
                                        <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

const AdminHeader: React.FC<{ toggleSidebar: () => void, isSidebarOpen: boolean }> = ({ toggleSidebar, isSidebarOpen }) => {
    const auth = useContext(AuthContext);
    const navigate = useNavigate();

    const handleLogout = () => {
        if (auth) auth.logout();
        navigate('/login');
    };

    return (
        <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center transition-colors duration-300">
            <div className="flex items-center gap-4">
                <button onClick={toggleSidebar} className="p-1 text-gray-500 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none">
                    <Menu className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-semibold text-gray-800 dark:text-white">Admin Dashboard</h1>
            </div>
            <div className='flex items-center gap-4'>
                <span className='hidden md:block text-gray-600 dark:text-gray-300'>Welcome, Admin</span>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-red-600 transition-colors duration-300 transform rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30"
                    title="Logout"
                >
                    <LogOut className="w-4 h-4" />
                    <span className="font-medium">Logout</span>
                </button>
            </div>
        </header>
    );
};


const AdminLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
    // Default open on desktop, closed on mobile
    const [isSidebarOpen, setIsSidebarOpen] = useState(window.innerWidth >= 1024);

    const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

    return (
        <div className="flex h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
            <AdminSidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />
            <div className="flex flex-col flex-1 overflow-hidden">
                <AdminHeader toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 dark:bg-gray-900 p-4 md:p-8 transition-colors duration-300">
                    <div className="dark:text-gray-200">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;
