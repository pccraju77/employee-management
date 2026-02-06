import { Router } from 'express';
import { getEmployees, saveEmployee, deleteEmployee } from '../store';

const router = Router();

// GET all employees
router.get('/', async (req, res) => {
    try {
        const employees = await getEmployees();
        res.json(employees);
    } catch (error) {
        res.status(500).json({ message: 'Error fetching employees' });
    }
});

// ADD employee
router.post('/', async (req, res) => {
    try {
        const employeeData = req.body;
        const newEmployee = {
            id: `emp-${Date.now()}`,
            ...employeeData
        };
        const saved = await saveEmployee(newEmployee);
        res.status(201).json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error saving employee' });
    }
});

// UPDATE employee
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const saved = await saveEmployee({ ...updatedData, id });
        res.json(saved);
    } catch (error) {
        res.status(500).json({ message: 'Error updating employee' });
    }
});

// DELETE employee
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await deleteEmployee(id);
        res.status(204).send();
    } catch (error) {
        res.status(500).json({ message: 'Error deleting employee' });
    }
});

// UPDATE PASSWORD
router.patch('/:id/password', async (req, res) => {
    try {
        const { id } = req.params;
        const { password } = req.body;

        if (!password) {
            return res.status(400).json({ message: 'Password is required' });
        }

        const saved = await saveEmployee({ id, password });
        res.json({ message: 'Password updated successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Error updating password' });
    }
});

export default router;
