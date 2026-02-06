import { Router } from 'express';
import { getEmployees, getLeaveRequests, saveLeaveRequest } from '../store';

const router = Router();

// GET all leaves
router.get('/', async (req, res) => {
    try {
        const leaves = await getLeaveRequests();
        res.json(leaves);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching leave requests' });
    }
});

// ADD leave request
router.post('/', async (req, res) => {
    try {
        const requestData = req.body;
        const employees = await getEmployees();
        const employee = employees.find(e => e.id === requestData.employeeId);

        if (!employee) {
            return res.status(404).json({ message: 'Employee not found' });
        }

        const newRequest = {
            id: `leave-${Date.now()}`,
            employeeName: `${employee.firstName} ${employee.lastName}`,
            status: 'pending',
            ...requestData
        };

        const saved = await saveLeaveRequest(newRequest);
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error saving leave request' });
    }
});

// UPDATE leave status
router.put('/:id/status', async (req, res) => {
    try {
        const { id } = req.params;
        const { status, adminRemarks } = req.body;
        const saved = await saveLeaveRequest({ id, status, adminRemarks });
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error updating leave status' });
    }
});

export default router;
