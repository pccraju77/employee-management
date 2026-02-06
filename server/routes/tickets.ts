import { Router } from 'express';
import { getTickets, saveTicket, getEmployees } from '../store';

const router = Router();

// GET all tickets
router.get('/', async (req, res) => {
    try {
        const tickets = await getTickets();
        res.json(tickets);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching tickets' });
    }
});

// CREATE ticket
router.post('/', async (req, res) => {
    try {
        const { employeeId, type, title, description, image } = req.body;
        const employees = await getEmployees();
        const employee = employees.find(e => e.id === employeeId);

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        const newTicket = {
            id: `tick-${Date.now()}`,
            employeeId,
            employeeName: `${employee.firstName} ${employee.lastName}`,
            type,
            title,
            description,
            image,
            status: 'open',
            createdAt: new Date().toISOString()
        };

        const saved = await saveTicket(newTicket);
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error creating ticket' });
    }
});

// UPDATE ticket (Status/Comments)
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminComments } = req.body;
        const saved = await saveTicket({ id, status, adminComments });
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error updating ticket' });
    }
});

export default router;
