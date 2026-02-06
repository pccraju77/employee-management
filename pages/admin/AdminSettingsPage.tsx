
import React, { useContext, useState, useEffect } from 'react';
import { DataContext } from '../../context/DataContext';
import { Building2, Clock, CalendarDays, ReceiptIndianRupee, Save, Globe, ShieldCheck } from 'lucide-react';

const AdminSettingsPage: React.FC = () => {
    const dataContext = useContext(DataContext);

    if (!dataContext) return <div>Loading...</div>;

    const { systemSettings, updateSystemSettings } = dataContext;
    const [formData, setFormData] = useState(systemSettings);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        if (systemSettings) {
            setFormData(systemSettings);
        }
    }, [systemSettings]);

    if (!formData) return <div>Loading settings...</div>;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev!,
                [parent]: { ...(prev![parent as keyof typeof prev] as any), [child]: Number(value) }
            }));
        } else {
            setFormData(prev => ({ ...prev!, [name]: value }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await updateSystemSettings(formData);
            setMessage({ text: 'System settings saved!', type: 'success' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (error) {
            setMessage({ text: 'Error saving settings.', type: 'error' });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8 pb-12">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">System Settings</h2>
                {message.text && (
                    <div className={`px-4 py-2 rounded-lg text-sm font-medium animate-bounce ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message.text}
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Company Branding */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 space-y-6">
                    <div className="flex items-center gap-3 mb-2 border-b dark:border-gray-700 pb-4">
                        <Building2 className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Company Branding</h3>
                    </div>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Name</label>
                            <input
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                                placeholder="Enter company name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Company Logo URL</label>
                            <div className="flex gap-4 items-center">
                                <img src={formData.companyLogo} alt="Logo Preview" className="w-12 h-12 rounded bg-gray-100 border p-1" />
                                <input
                                    name="companyLogo"
                                    value={formData.companyLogo}
                                    onChange={handleInputChange}
                                    className="flex-1 px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary text-xs"
                                    placeholder="Logo URL"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Headquarters Location</label>
                            <div className="relative">
                                <Globe className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                <input
                                    name="officeLocation"
                                    value={formData.officeLocation}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                                    placeholder="e.g. Mumbai, India"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Shift Polices */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 space-y-6">
                    <div className="flex items-center gap-3 mb-2 border-b dark:border-gray-700 pb-4">
                        <Clock className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Shift & Attendance</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Shift Start</label>
                            <input
                                type="time"
                                name="shiftStart"
                                value={formData.shiftStart}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Shift End</label>
                            <input
                                type="time"
                                name="shiftEnd"
                                value={formData.shiftEnd}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Grace Period (Minutes)</label>
                            <div className="relative">
                                <ShieldCheck className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                                <input
                                    type="number"
                                    name="gracePeriodMinutes"
                                    value={formData.gracePeriodMinutes}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                                    min="0"
                                    max="60"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Leave Credits */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 space-y-6">
                    <div className="flex items-center gap-3 mb-2 border-b dark:border-gray-700 pb-4">
                        <CalendarDays className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Annual Leave Credits</h3>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Sick Leave</label>
                            <input
                                type="number"
                                name="leaveCredits.sick"
                                value={formData.leaveCredits.sick}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Casual Leave</label>
                            <input
                                type="number"
                                name="leaveCredits.casual"
                                value={formData.leaveCredits.casual}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Earned Leave</label>
                            <input
                                type="number"
                                name="leaveCredits.earned"
                                value={formData.leaveCredits.earned}
                                onChange={handleInputChange}
                                className="w-full px-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                            />
                        </div>
                    </div>
                </div>

                {/* Submit Section */}
                <div className="lg:col-span-2 flex justify-center pt-4">
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="flex items-center gap-3 px-12 py-4 bg-primary text-white font-black text-lg rounded-xl hover:bg-blue-700 transition-all shadow-xl hover:shadow-2xl active:scale-95 disabled:opacity-50"
                    >
                        <Save className="w-6 h-6" />
                        {isSaving ? 'Updating System...' : 'Save Global Settings'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AdminSettingsPage;
