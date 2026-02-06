import React, { useContext } from 'react';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { IndianRupee, Briefcase, Calendar } from 'lucide-react';

const MySalaryPage: React.FC = () => {
    const dataContext = useContext(DataContext);
    const authContext = useContext(AuthContext);

    if (!dataContext || !authContext) return <div>Loading...</div>;

    const { user } = authContext;
    const { employees } = dataContext;

    const employee = employees.find(e => e.email === user?.email);

    if (!employee) return <div>Employee profile not found.</div>;

    let annualSalary = employee.salary;
    let basicSalary, hra, da, allowances, pf, tax;

    if (employee.salaryBreakdown) {
        basicSalary = employee.salaryBreakdown.basic;
        hra = employee.salaryBreakdown.hra;
        da = employee.salaryBreakdown.da;
        allowances = employee.salaryBreakdown.allowances;
        pf = employee.salaryBreakdown.pf;
        tax = employee.salaryBreakdown.tax;

        // Recalculate annual based on valid breakdown components
        const monthlyGross = basicSalary + hra + da + allowances;
        annualSalary = monthlyGross * 12;
    } else {
        const monthlySalary = annualSalary / 12;
        basicSalary = monthlySalary * 0.4;
        hra = monthlySalary * 0.2;
        da = monthlySalary * 0.1;
        allowances = monthlySalary * 0.3;
        pf = basicSalary * 0.12;
        tax = monthlySalary > 50000 ? monthlySalary * 0.1 : 0;
    }

    const monthlySalary = annualSalary / 12; // Derived from whichever annual is used
    const totalDeductions = pf + tax;
    const netSalary = monthlySalary - totalDeductions;

    return (
        <div className="space-y-6">
            {/* Header Card */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md border-l-4 border-green-500 dark:border-green-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="flex justify-between items-start">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">My Salary Details</h2>
                        <p className="text-gray-500 dark:text-gray-400 mt-1">Salary breakdown and payment structure</p>
                    </div>
                    <div className="bg-green-100 dark:bg-green-900 p-3 rounded-full text-green-600 dark:text-green-300">
                        <IndianRupee className="w-8 h-8" />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Salary Overview */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4 flex items-center gap-2">
                        <Briefcase className="w-5 h-5 text-primary" />
                        Employment Details
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between border-b dark:border-gray-700 pb-2">
                            <span className="text-gray-500 dark:text-gray-400">Designation</span>
                            <span className="font-medium text-gray-800 dark:text-white">{employee.position}</span>
                        </div>
                        <div className="flex justify-between border-b dark:border-gray-700 pb-2">
                            <span className="text-gray-500 dark:text-gray-400">Department</span>
                            <span className="font-medium text-gray-800 dark:text-white">{employee.department}</span>
                        </div>
                        <div className="flex justify-between border-b dark:border-gray-700 pb-2">
                            <span className="text-gray-500 dark:text-gray-400">Date of Joining</span>
                            <span className="font-medium text-gray-800 dark:text-white">{employee.dateOfJoining}</span>
                        </div>
                        <div className="flex justify-between pt-2">
                            <span className="text-gray-500 dark:text-gray-400">Annual CTC</span>
                            <span className="font-bold text-green-600 dark:text-green-400">₹{annualSalary.toLocaleString()}</span>
                        </div>
                    </div>
                </div>

                {/* Net Pay Card */}
                <div className="bg-gradient-to-br from-primary to-blue-600 p-6 rounded-xl shadow-md text-white flex flex-col justify-center transition-all duration-300 hover:shadow-xl hover:-translate-x-1">
                    <p className="text-blue-100 mb-2">Estimated Monthly Net Pay</p>
                    <div className="text-4xl font-bold mb-4">₹{netSalary.toFixed(2)}</div>
                    <div className="text-sm text-blue-100 bg-white/10 p-3 rounded-lg">
                        * This is an estimated value based on your salary structure. Actual credits may vary.
                    </div>
                </div>
            </div>

            {/* Breakdown Table */}
            <div className="bg-white dark:bg-gray-800 p-8 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg">
                <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-6">Monthly Salary Breakdown</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Earnings */}
                    <div>
                        <h4 className="text-md font-medium text-green-600 dark:text-green-400 mb-4 border-b dark:border-gray-700 pb-2">Earnings</h4>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Basic Salary</span>
                                <span className="font-medium dark:text-gray-200">₹{basicSalary.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">House Rent Allowance (HRA)</span>
                                <span className="font-medium dark:text-gray-200">₹{hra.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Dearness Allowance (DA)</span>
                                <span className="font-medium dark:text-gray-200">₹{da.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Special Allowances</span>
                                <span className="font-medium dark:text-gray-200">₹{allowances.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between border-t border-dashed dark:border-gray-600 pt-3 mt-2">
                                <span className="font-semibold text-gray-800 dark:text-gray-200">Gross Earnings</span>
                                <span className="font-bold text-gray-800 dark:text-white">₹{monthlySalary.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Deductions */}
                    <div>
                        <h4 className="text-md font-medium text-red-500 dark:text-red-400 mb-4 border-b dark:border-gray-700 pb-2">Deductions</h4>
                        <div className="space-y-3">
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Provident Fund (PF)</span>
                                <span className="font-medium dark:text-gray-200">₹{pf.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Professional Tax</span>
                                <span className="font-medium text-gray-500 dark:text-gray-400">₹0.00</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-600 dark:text-gray-400">Income Tax (TDS)</span>
                                <span className="font-medium dark:text-gray-200">₹{tax.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-transparent select-none">
                                <span>Placeholder</span>
                                <span>0.00</span>
                            </div>
                            <div className="flex justify-between border-t border-dashed dark:border-gray-600 pt-3 mt-2">
                                <span className="font-semibold text-gray-800 dark:text-gray-200">Total Deductions</span>
                                <span className="font-bold text-red-500 dark:text-red-400">₹{totalDeductions.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MySalaryPage;
