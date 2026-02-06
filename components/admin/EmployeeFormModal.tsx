
import React, { useState, useEffect, useContext } from 'react';
import { Employee } from '../../types';
import { DataContext } from '../../context/DataContext';
import { X } from 'lucide-react';

interface EmployeeFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    employeeToEdit: Employee | null;
}

const EmployeeFormModal: React.FC<EmployeeFormModalProps> = ({ isOpen, onClose, employeeToEdit }) => {
    const dataContext = useContext(DataContext);
    const initialFormData: Omit<Employee, 'id'> = {
        userId: `user-${Date.now()}`,
        firstName: '',
        lastName: '',
        employeeId: `EMP${Math.floor(1000 + Math.random() * 9000)}`,
        department: '',
        position: '',
        dateOfJoining: new Date().toISOString().split('T')[0],
        salary: 50000,
        phone: '',
        address: '',
        status: 'active',
        profileImage: 'https://picsum.photos/200',
        email: ''
    };
    const [formData, setFormData] = useState<Omit<Employee, 'id'>>(initialFormData);

    useEffect(() => {
        if (employeeToEdit) {
            setFormData(employeeToEdit);
        } else {
            setFormData(initialFormData);
        }
    }, [employeeToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name.startsWith('salaryBreakdown.')) {
            const field = name.split('.')[1];
            const newValue = Number(value);

            setFormData(prev => {
                const currentBreakdown = { ...prev.salaryBreakdown, [field]: newValue } as any;

                // Auto-calculate Total Annual CTC if components change
                // Monthly Gross = Basic + HRA + DA + Allowances
                const monthlyGross = (currentBreakdown.basic || 0) +
                    (currentBreakdown.hra || 0) +
                    (currentBreakdown.da || 0) +
                    (currentBreakdown.allowances || 0);

                return {
                    ...prev,
                    salary: monthlyGross * 12, // Update Annual CTC
                    salaryBreakdown: currentBreakdown
                };
            });
        } else {
            setFormData(prev => ({ ...prev, [name]: name === 'salary' ? Number(value) : value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const finalData = { ...formData };

        // If salary breakups are not manually entered (or partially), maybe we could auto-calculate?
        // For now, we trust the admin enters them if they want to override. 
        // Or we can pre-fill them when Total Salary changes.

        // Ensure salaryBreakdown exists if any field was touched, else undefined
        if (finalData.salaryBreakdown && Object.values(finalData.salaryBreakdown).every(v => v === 0)) {
            delete finalData.salaryBreakdown;
        }

        if (employeeToEdit) {
            dataContext?.updateEmployee(finalData as Employee);
        } else {
            dataContext?.addEmployee(finalData);
        }
        onClose();
    };

    // Auto-calculate breakdown when Total Salary matches specific ratios AND breakdown is empty/default
    // We only trigger this if the user edits the Annual CTC field directly and hasn't set a custom breakdown yet
    useEffect(() => {
        if (!employeeToEdit && formData.salary && (!formData.salaryBreakdown || Object.values(formData.salaryBreakdown).every(v => v === 0))) {
            const monthly = formData.salary / 12;
            setFormData(prev => ({
                ...prev,
                salaryBreakdown: {
                    basic: parseFloat((monthly * 0.4).toFixed(2)),
                    hra: parseFloat((monthly * 0.2).toFixed(2)),
                    da: parseFloat((monthly * 0.1).toFixed(2)),
                    allowances: parseFloat((monthly * 0.3).toFixed(2)),
                    pf: parseFloat((monthly * 0.048).toFixed(2)),
                    tax: parseFloat((monthly > 50000 ? monthly * 0.1 : 0).toFixed(2))
                }
            }));
        }
    }, [formData.salary, employeeToEdit]);


    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto transition-colors duration-300">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 dark:text-white">{employeeToEdit ? 'Edit Employee' : 'Add New Employee'}</h3>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-white">
                        <X size={24} />
                    </button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                            <input type="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Phone</label>
                            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Position</label>
                            <input type="text" name="position" value={formData.position} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Department</label>
                            <input type="text" name="department" value={formData.department} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Annual CTC (₹)</label>
                            <input type="number" name="salary" value={formData.salary} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Status</label>
                            <select name="status" value={formData.status} onChange={handleChange} className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white">
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                            </select>
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Address</label>
                            <input type="text" name="address" value={formData.address} onChange={handleChange} required className="mt-1 block w-full input-style dark:bg-gray-700 dark:border-gray-600 dark:text-white" />
                        </div>
                    </div>

                    <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg border border-gray-200 dark:border-gray-600">
                        <h4 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-3 border-b dark:border-gray-600 pb-2">Salary Structure (Monthly Breakdown)</h4>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Basic</label>
                                <input type="number" name="salaryBreakdown.basic" value={formData.salaryBreakdown?.basic || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">HRA</label>
                                <input type="number" name="salaryBreakdown.hra" value={formData.salaryBreakdown?.hra || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">DA</label>
                                <input type="number" name="salaryBreakdown.da" value={formData.salaryBreakdown?.da || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Allowances</label>
                                <input type="number" name="salaryBreakdown.allowances" value={formData.salaryBreakdown?.allowances || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase text-red-500 dark:text-red-400">PF (Deduction)</label>
                                <input type="number" name="salaryBreakdown.pf" value={formData.salaryBreakdown?.pf || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                            <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 uppercase text-red-500 dark:text-red-400">Tax (Deduction)</label>
                                <input type="number" name="salaryBreakdown.tax" value={formData.salaryBreakdown?.tax || 0} onChange={handleChange} className="mt-1 block w-full input-style text-sm dark:bg-gray-600 dark:border-gray-500 dark:text-white" />
                            </div>
                        </div>
                    </div>

                    <style>{`.input-style { padding: 0.5rem 0.75rem; border: 1px solid #D1D5DB; border-radius: 0.375rem; width: 100%; } .input-style:focus { outline: none; ring: 2px; border-color: #3B82F6 }`}</style>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EmployeeFormModal;
