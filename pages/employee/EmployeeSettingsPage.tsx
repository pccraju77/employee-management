
import React, { useContext, useState, useEffect } from 'react';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { Bell, Shield, User, MapPin, Phone, Save } from 'lucide-react';

const EmployeeSettingsPage: React.FC = () => {
    const dataContext = useContext(DataContext);
    const authContext = useContext(AuthContext);

    if (!dataContext || !authContext) return <div>Loading...</div>;

    const { user } = authContext;
    const { employees, updateEmployee } = dataContext;

    const currentEmployee = employees.find(e => e.email === user?.email);
    const [formData, setFormData] = useState(currentEmployee || null);
    const [isSaving, setIsSaving] = useState(false);
    const [message, setMessage] = useState({ text: '', type: '' });

    useEffect(() => {
        if (currentEmployee) {
            setFormData(currentEmployee);
        }
    }, [currentEmployee]);

    if (!formData) return <div>Employee not found.</div>;

    const handleToggle = (section: 'notificationPreferences' | 'privacySettings', field: string) => {
        setFormData(prev => {
            if (!prev) return prev;
            const updatedSection = { ...(prev[section] as any), [field]: !(prev[section] as any)[field] };
            return { ...prev, [section]: updatedSection };
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData(prev => ({
                ...prev!,
                [parent]: { ...(prev![parent as keyof typeof prev] as any), [child]: value }
            }));
        } else {
            setFormData(prev => ({ ...prev!, [name]: value }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);
        try {
            await updateEmployee(formData);
            setMessage({ text: 'Settings updated successfully!', type: 'success' });
            setTimeout(() => setMessage({ text: '', type: '' }), 3000);
        } catch (error) {
            setMessage({ text: 'Error updating settings.', type: 'error' });
        } finally {
            setIsSaving(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 pb-12">
            <div className="flex justify-between items-center">
                <h2 className="text-3xl font-bold text-gray-800 dark:text-white">Settings</h2>
                {message.text && (
                    <div className={`px-4 py-2 rounded-lg text-sm font-medium ${message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                        {message.text}
                    </div>
                )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Profile Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-6 border-b dark:border-gray-700 pb-4">
                        <User className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Personal Information</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Home Address</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                <textarea
                                    name="homeAddress"
                                    value={formData.homeAddress || ''}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary h-24"
                                    placeholder="Enter your home address"
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Emergency Contact</label>
                            <div className="relative">
                                <User className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                <input
                                    name="emergencyContact.name"
                                    value={formData.emergencyContact?.name || ''}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                                    placeholder="Contact Name"
                                />
                            </div>
                            <div className="relative">
                                <Phone className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
                                <input
                                    name="emergencyContact.phone"
                                    value={formData.emergencyContact?.phone || ''}
                                    onChange={handleInputChange}
                                    className="w-full pl-10 pr-4 py-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 focus:ring-2 focus:ring-primary"
                                    placeholder="Contact Phone"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Notifications Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-6 border-b dark:border-gray-700 pb-4">
                        <Bell className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Notifications</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { id: 'email', label: 'Email Notifications' },
                            { id: 'push', label: 'Push Notifications' },
                            { id: 'leaveUpdates', label: 'Leave Status Updates' },
                            { id: 'salaryUpdates', label: 'Salary Slip Alerts' }
                        ].map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                                <button
                                    type="button"
                                    onClick={() => handleToggle('notificationPreferences', item.id)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${formData.notificationPreferences?.[item.id as keyof typeof formData.notificationPreferences] ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.notificationPreferences?.[item.id as keyof typeof formData.notificationPreferences] ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Privacy Section */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border border-gray-100 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-6 border-b dark:border-gray-700 pb-4">
                        <Shield className="w-6 h-6 text-primary" />
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-white">Privacy</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { id: 'showPhone', label: 'Show Phone Number in Directory' },
                            { id: 'showEmail', label: 'Show Email in Directory' }
                        ].map(item => (
                            <div key={item.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                                <span className="text-sm text-gray-700 dark:text-gray-300">{item.label}</span>
                                <button
                                    type="button"
                                    onClick={() => handleToggle('privacySettings', item.id)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${formData.privacySettings?.[item.id as keyof typeof formData.privacySettings] ? 'bg-primary' : 'bg-gray-300 dark:bg-gray-600'}`}
                                >
                                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${formData.privacySettings?.[item.id as keyof typeof formData.privacySettings] ? 'translate-x-6' : 'translate-x-1'}`} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="flex justify-end">
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="flex items-center gap-2 px-6 py-3 bg-primary text-white font-bold rounded-lg hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50"
                    >
                        <Save className="w-5 h-5" />
                        {isSaving ? 'Saving...' : 'Save All Changes'}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default EmployeeSettingsPage;
