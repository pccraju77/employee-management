
import React, { useContext } from 'react';
import { Users, UserCheck, UserX, CalendarOff } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import BarChartComponent from '../../components/charts/BarChartComponent';
import PieChartComponent from '../../components/charts/PieChartComponent';
import AreaChartComponent from '../../components/charts/AreaChartComponent';
import { DataContext } from '../../context/DataContext';

const AdminDashboard: React.FC = () => {
    const dataContext = useContext(DataContext);

    if (!dataContext) {
        return <div>Loading...</div>;
    }

    const { employees, leaveRequests, attendance } = dataContext;

    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(e => e.status === 'active').length;
    const inactiveEmployees = totalEmployees - activeEmployees;
    const pendingLeaves = leaveRequests.filter(l => l.status === 'pending').length;

    // Map attendance to include employee names
    const enrichedAttendance = attendance.slice(-10).reverse().map(record => {
        const emp = employees.find(e => e.id === record.employeeId);
        return {
            ...record,
            employeeName: emp ? `${emp.firstName} ${emp.lastName}` : 'Unknown'
        };
    });

    // Department wise employee count
    const departmentData = employees.reduce((acc, employee) => {
        const dept = employee.department;
        if (!acc[dept]) {
            acc[dept] = { name: dept, count: 0 };
        }
        acc[dept].count++;
        return acc;
    }, {} as Record<string, { name: string, count: number }>);

    // Salary Distribution Chart
    const salaryData = employees.reduce((acc, employee) => {
        const dept = employee.department;
        if (!acc[dept]) {
            acc[dept] = { name: dept, totalSalary: 0 };
        }
        acc[dept].totalSalary += employee.salary || 0;
        return acc;
    }, {} as Record<string, { name: string, totalSalary: number }>);

    // Leave Type Distribution Chart
    const leaveDistribution = leaveRequests.reduce((acc, request) => {
        const type = request.leaveType;
        if (!acc[type]) {
            acc[type] = { name: type.charAt(0).toUpperCase() + type.slice(1), value: 0 };
        }
        acc[type].value++;
        return acc;
    }, {} as Record<string, { name: string, value: number }>);

    return (
        <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
                <StatCard title="Total Employees" value={totalEmployees} icon={Users} color="bg-blue-500" />
                <StatCard title="Active Employees" value={activeEmployees} icon={UserCheck} color="bg-green-500" />
                <StatCard title="Inactive Employees" value={inactiveEmployees} icon={UserX} color="bg-yellow-500" />
                <StatCard title="Pending Leaves" value={pendingLeaves} icon={CalendarOff} color="bg-red-500" />
            </div>

            {/* Charts Row 1 */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <BarChartComponent
                    data={Object.values(departmentData)}
                    barKey="count"
                    xAxisKey="name"
                    title="Employees by Department"
                    fillColor="#3B82F6"
                />
                <AreaChartComponent
                    data={Object.values(salaryData)}
                    dataKey="totalSalary"
                    xAxisKey="name"
                    title="Salary Expenditure by Dept (₹)"
                    color="#10B981"
                />
            </div>

            {/* Charts and Leaves Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-1">
                    <PieChartComponent
                        data={Object.values(leaveDistribution)}
                        title="Leave Distribution"
                    />
                </div>
                <div className="lg:col-span-2 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Recent Leave Requests</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                            <thead className="bg-gray-50 dark:bg-gray-700">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Employee</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Type</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                                {leaveRequests.slice(0, 5).map(req => (
                                    <tr key={req.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200 cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{req.employeeName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 capitalize">{req.leaveType}</td>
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

            {/* Attendance Table */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-6 border-l-4 border-primary pl-4">Daily Attendance Logs</h3>
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                        <thead className="bg-gray-50 dark:bg-gray-700">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Employee</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Check In</th>
                                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Check Out</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
                            {enrichedAttendance.map((record) => (
                                <tr key={record.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors duration-200">
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{record.employeeName}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{record.date}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-green-600 dark:text-green-400 font-mono font-bold">
                                        {record.checkIn || '--:--'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-orange-600 dark:text-orange-400 font-mono font-bold">
                                        {record.checkOut || '--:--'}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${record.status === 'present' ? 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300' :
                                            record.status === 'absent' ? 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300' :
                                                'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300'
                                            }`}>
                                            {record.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
