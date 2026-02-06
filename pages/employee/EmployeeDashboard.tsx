
import React, { useContext } from 'react';
import { mockEmployees, mockLeaveRequests, mockAttendance } from '../../data/mockData';
import { User, Clock, CalendarOff } from 'lucide-react';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';

const EmployeeDashboard: React.FC = () => {
    const dataContext = useContext(DataContext);
    const authContext = useContext(AuthContext);

    if (!dataContext || !authContext) return <div>Loading...</div>;

    const { user } = authContext;
    const { employees, leaveRequests, attendance, markAttendance } = dataContext;

    // Find employee by email (more robust than ID for new employees)
    const employee = employees.find(e => e.email === user?.email);

    if (!employee) return <div>Employee profile not found. Please contact admin.</div>;

    const employeeId = employee.id;

    const leaves = leaveRequests.filter(l => l.employeeId === employee.id);
    const myAttendance = attendance.filter(a => a.employeeId === employee.id).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    const lastAttendance = myAttendance[0];

    const today = new Date().toISOString().split('T')[0];
    const todaysRecord = attendance.find(a => a.employeeId === employeeId && a.date === today);

    const checkInTime = todaysRecord?.checkIn ?? null;
    const checkOutTime = todaysRecord?.checkOut ?? null;

    const handleCheckIn = () => {
        markAttendance(employeeId, 'checkIn');
    }
    const handleCheckOut = () => {
        markAttendance(employeeId, 'checkOut');
    }


    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Profile & Attendance */}
                <div className="lg:col-span-1 space-y-8">
                    {/* Profile Card */}
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md text-center transition-colors duration-300">
                        <img className="w-24 h-24 rounded-full mx-auto -mt-12 border-4 border-white dark:border-gray-700" src={employee.profileImage} alt="Profile" />
                        <h3 className="text-xl font-bold mt-4 dark:text-white">{employee.firstName} {employee.lastName}</h3>
                        <p className="text-gray-500 dark:text-gray-400">{employee.position}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{employee.department} Department</p>
                    </div>

                    {/* Attendance Widget */}
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md transition-colors duration-300">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Mark Attendance</h3>
                        <div className="text-center text-2xl font-bold text-gray-700 dark:text-gray-200 mb-4">
                            {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                        </div>
                        <div className="flex justify-around items-center">
                            <div>
                                <button
                                    onClick={handleCheckIn}
                                    disabled={!!checkInTime}
                                    className="px-6 py-3 font-semibold text-white bg-green-500 rounded-lg disabled:bg-gray-400 disabled:dark:bg-gray-600 hover:bg-green-600 transition-colors"
                                >
                                    Check In
                                </button>
                                <p className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">{checkInTime || '--:--'}</p>
                            </div>
                            <div>
                                <button
                                    onClick={handleCheckOut}
                                    disabled={!checkInTime || !!checkOutTime}
                                    className="px-6 py-3 font-semibold text-white bg-red-500 rounded-lg disabled:bg-gray-400 disabled:dark:bg-gray-600 hover:bg-red-600 transition-colors"
                                >
                                    Check Out
                                </button>
                                <p className="text-center mt-2 text-sm text-gray-600 dark:text-gray-400">{checkOutTime || '--:--'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column: Stats & Leaves */}
                <div className="lg:col-span-2 space-y-8">
                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md flex items-center gap-4 transition-colors duration-300">
                            <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-500 dark:text-blue-300"><User /></div>
                            <div>
                                <p className="font-semibold text-gray-700 dark:text-gray-200">Status</p>
                                <p className="text-gray-500 dark:text-gray-400 capitalize">{employee.status}</p>
                            </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md flex items-center gap-4 transition-colors duration-300">
                            <div className="p-3 rounded-full bg-green-100 dark:bg-green-900 text-green-500 dark:text-green-300"><Clock /></div>
                            <div>
                                <p className="font-semibold text-gray-700 dark:text-gray-200">Last Check In</p>
                                <p className="text-gray-500 dark:text-gray-400">{lastAttendance?.checkIn || 'N/A'}</p>
                            </div>
                        </div>
                        <div className="p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md flex items-center gap-4 transition-colors duration-300">
                            <div className="p-3 rounded-full bg-yellow-100 dark:bg-yellow-900 text-yellow-500 dark:text-yellow-300"><CalendarOff /></div>
                            <div>
                                <p className="font-semibold text-gray-700 dark:text-gray-200">Pending Leaves</p>
                                <p className="text-gray-500 dark:text-gray-400">{leaves.filter(l => l.status === 'pending').length}</p>
                            </div>
                        </div>
                    </div>

                    {/* Leave Status */}
                    <div className="p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md transition-colors duration-300">
                        <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">My Leave Requests</h3>
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                                <thead className="bg-gray-50 dark:bg-gray-700">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Dates</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                    {leaves.map(req => (
                                        <tr key={req.id}>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{req.startDate} to {req.endDate}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{req.leaveType}</td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${req.status === 'approved' ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200' :
                                                    req.status === 'pending' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                                        'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
                                                    }`}>
                                                    {req.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EmployeeDashboard;
