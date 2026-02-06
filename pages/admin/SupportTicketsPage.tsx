import React, { useContext, useState } from 'react';
import { DataContext } from '../../context/DataContext';
import { Ticket } from '../../types';

const SupportTicketsPage: React.FC = () => {
    const dataContext = useContext(DataContext);

    if (!dataContext) return <div>Loading...</div>;

    const { tickets, updateTicketStatus } = dataContext;
    const [filter, setFilter] = useState<'all' | 'open' | 'closed'>('all');

    const filteredTickets = tickets.filter(t => {
        if (filter === 'all') return true;
        if (filter === 'open') return t.status !== 'closed';
        return t.status === 'closed';
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    const handleStatusUpdate = (id: string, newStatus: string) => {
        const comments = prompt("Add admin comments (optional):");
        if (comments !== null) {
            updateTicketStatus(id, newStatus, comments);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Support Tickets Management</h2>
                <div className="flex bg-white dark:bg-gray-800 rounded-lg p-1 shadow-sm border dark:border-gray-700">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-4 py-1 rounded-md text-sm font-medium transition ${filter === 'all' ? 'bg-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('open')}
                        className={`px-4 py-1 rounded-md text-sm font-medium transition ${filter === 'open' ? 'bg-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        Open
                    </button>
                    <button
                        onClick={() => setFilter('closed')}
                        className={`px-4 py-1 rounded-md text-sm font-medium transition ${filter === 'closed' ? 'bg-primary text-white' : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
                    >
                        Closed
                    </button>
                </div>
            </div>

            <div className="grid gap-6">
                {filteredTickets.map(ticket => (
                    <div key={ticket.id} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-l-primary dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-gray-800 dark:text-white">{ticket.title}</h3>
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    Raised by <span className="font-medium text-gray-700 dark:text-gray-300">{ticket.employeeName}</span> on {new Date(ticket.createdAt).toLocaleDateString()}
                                </p>
                            </div>
                            <span className={`px-3 py-1 text-sm rounded-full border ${ticket.status === 'open' ? 'bg-yellow-50 text-yellow-700 border-yellow-200 dark:bg-yellow-900 dark:text-yellow-200 dark:border-yellow-800' :
                                ticket.status === 'in-progress' ? 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900 dark:text-blue-200 dark:border-blue-800' :
                                    'bg-green-50 text-green-700 border-green-200 dark:bg-green-900 dark:text-green-200 dark:border-green-800'
                                }`}>
                                {ticket.status.toUpperCase()}
                            </span>
                        </div>

                        <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg mb-4 text-gray-700 dark:text-gray-200">
                            <p className="whitespace-pre-wrap">{ticket.description}</p>
                            {ticket.image && (
                                <img src={ticket.image} alt="Attachment" className="mt-3 h-32 rounded-lg border dark:border-gray-600 object-cover" />
                            )}
                        </div>

                        {ticket.adminComments && (
                            <div className="mb-4 text-sm text-gray-600 dark:text-gray-400 italic border-l-2 border-gray-300 dark:border-gray-600 pl-3">
                                " {ticket.adminComments} " — Admin
                            </div>
                        )}

                        <div className="flex justify-end gap-3 pt-2 border-t dark:border-gray-700 mt-2">
                            {ticket.status !== 'closed' && (
                                <>
                                    <button
                                        onClick={() => handleStatusUpdate(ticket.id, 'in-progress')}
                                        className="px-3 py-1 text-blue-600 dark:text-blue-400 border border-blue-600 dark:border-blue-400 rounded hover:bg-blue-50 dark:hover:bg-blue-900/30 text-sm font-medium"
                                    >
                                        Mark In-Progress
                                    </button>
                                    <button
                                        onClick={() => handleStatusUpdate(ticket.id, 'closed')}
                                        className="px-3 py-1 text-green-600 dark:text-green-400 border border-green-600 dark:border-green-400 rounded hover:bg-green-50 dark:hover:bg-green-900/30 text-sm font-medium"
                                    >
                                        Close Ticket
                                    </button>
                                </>
                            )}
                            {ticket.status === 'closed' && (
                                <button
                                    onClick={() => handleStatusUpdate(ticket.id, 'open')}
                                    className="px-3 py-1 text-gray-500 dark:text-gray-400 border border-gray-300 dark:border-gray-600 rounded hover:bg-gray-50 dark:hover:bg-gray-700 text-sm"
                                >
                                    Re-open
                                </button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SupportTicketsPage;
