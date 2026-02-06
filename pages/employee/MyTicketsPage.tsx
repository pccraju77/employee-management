import React, { useState, useContext } from 'react';
import { DataContext } from '../../context/DataContext';
import { AuthContext } from '../../context/AuthContext';
import { Plus, Image as ImageIcon } from 'lucide-react';
import { Ticket } from '../../types';

const MyTicketsPage: React.FC = () => {
    const dataContext = useContext(DataContext);
    const authContext = useContext(AuthContext);

    if (!dataContext || !authContext) return <div>Loading...</div>;

    const { user } = authContext;
    const { tickets, addTicket, employees } = dataContext;

    const employee = employees.find(e => e.email === user?.email);
    if (!employee) return <div>Employee not found</div>;

    const myTickets = tickets.filter(t => t.employeeId === employee.id).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const [showForm, setShowForm] = useState(false);
    const [newTicket, setNewTicket] = useState<{
        type: 'complaint' | 'suggestion';
        title: string;
        description: string;
        image: string | undefined;
    }>({
        type: 'complaint',
        title: '',
        description: '',
        image: undefined
    });

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setNewTicket(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setNewTicket(prev => ({ ...prev, image: reader.result as string }));
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        addTicket({
            employeeId: employee.id,
            type: newTicket.type,
            title: newTicket.title,
            description: newTicket.description,
            image: newTicket.image
        });
        setShowForm(false);
        setNewTicket({ type: 'complaint', title: '', description: '', image: undefined });
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Help Desk & Support</h2>
                <button
                    onClick={() => setShowForm(!showForm)}
                    className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-700 transition"
                >
                    <Plus className="w-4 h-4" />
                    New Ticket
                </button>
            </div>

            {showForm && (
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border dark:border-gray-700 animate-in fade-in slide-in-from-top-4 transition-colors duration-300">
                    <h3 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">Create New Ticket</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Type</label>
                                <select
                                    name="type"
                                    value={newTicket.type}
                                    onChange={handleInputChange}
                                    className="w-full px-3 py-2 border dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white"
                                >
                                    <option value="complaint">Complaint</option>
                                    <option value="suggestion">Suggestion</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Title</label>
                                <input
                                    type="text"
                                    name="title"
                                    value={newTicket.title}
                                    onChange={handleInputChange}
                                    required
                                    placeholder="Brief summary of the issue"
                                    className="w-full px-3 py-2 border dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Description</label>
                            <textarea
                                name="description"
                                value={newTicket.description}
                                onChange={handleInputChange}
                                required
                                rows={4}
                                placeholder="Detailed explanation..."
                                className="w-full px-3 py-2 border dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
                            ></textarea>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Attachment (Optional)</label>
                            <div className="flex items-center gap-4">
                                <label className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
                                    <ImageIcon className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                                    <span className="text-sm text-gray-600 dark:text-gray-300">Upload Image</span>
                                    <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
                                </label>
                                {newTicket.image && (
                                    <span className="text-sm text-green-600 dark:text-green-400">Image attached</span>
                                )}
                            </div>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => setShowForm(false)}
                                className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="px-6 py-2 bg-secondary text-white rounded-lg hover:bg-green-700 transition"
                            >
                                Submit Ticket
                            </button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid gap-4">
                {myTickets.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl shadow-sm border dark:border-gray-700 transition-colors duration-300">
                        No tickets found. Raise a ticket if you have any issues.
                    </div>
                ) : (
                    myTickets.map(ticket => (
                        <div key={ticket.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-3">
                                    <span className={`px-2 py-1 text-xs font-semibold rounded-full uppercase ${ticket.type === 'complaint' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-200' : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200'
                                        }`}>
                                        {ticket.type}
                                    </span>
                                    <h3 className="font-semibold text-lg text-gray-800 dark:text-white">{ticket.title}</h3>
                                </div>
                                <span className={`px-3 py-1 text-sm rounded-full ${ticket.status === 'open' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200' :
                                    ticket.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' :
                                        'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                                    }`}>
                                    {ticket.status}
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-300 mb-4">{ticket.description}</p>

                            {ticket.image && (
                                <div className="mb-4">
                                    <img src={ticket.image} alt="Attachment" className="h-32 rounded-lg border dark:border-gray-600 object-cover" />
                                </div>
                            )}

                            <div className="flex flex-col md:flex-row justify-between text-sm text-gray-500 dark:text-gray-400 border-t dark:border-gray-700 pt-4">
                                <span>Created: {new Date(ticket.createdAt).toLocaleDateString()}</span>
                                {ticket.adminComments && (
                                    <div className="mt-2 md:mt-0 p-2 bg-gray-50 dark:bg-gray-700 rounded text-gray-700 dark:text-gray-200 border-l-2 border-primary">
                                        <span className="font-semibold">Admin:</span> {ticket.adminComments}
                                    </div>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default MyTicketsPage;
