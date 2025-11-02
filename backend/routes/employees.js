const express = require('express');
const router = express.Router();
const Employee = require('../models/Employee');
const Department = require('../models/Department');

// Helper: resolve department input (string id/name or array) to array of ObjectId
async function resolveDepartments(input) {
  if (!input) return [];
  const arr = Array.isArray(input) ? input : [input];
  const ids = [];
  for (let item of arr) {
    if (!item) continue;
    // If looks like ObjectId, use directly
    if (typeof item === 'string' && item.match(/^[0-9a-fA-F]{24}$/)) {
      ids.push(item);
      continue;
    }
    // Try to find by name
    const found = await Department.findOne({ name: item });
    if (found) ids.push(found._id);
  }
  return ids;
}

// Create employee
router.post('/', async (req, res) => {
  try {
    const { firstName, lastName, department } = req.body;
    const departments = await resolveDepartments(department);
    const emp = new Employee({ firstName, lastName, departments });
    await emp.save();
    res.status(201).json(await emp.populate('departments'));
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all
router.get('/', async (req, res) => {
  const emps = await Employee.find().populate('departments').sort({ lastName: 1 });
  res.json(emps);
});

// Read one
router.get('/:id', async (req, res) => {
  try {
    const emp = await Employee.findById(req.params.id).populate('departments');
    if (!emp) return res.status(404).json({ error: 'Not found' });
    res.json(emp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Update
router.put('/:id', async (req, res) => {
  try {
    const { firstName, lastName, department } = req.body;
    const departments = await resolveDepartments(department);
    const emp = await Employee.findByIdAndUpdate(req.params.id, { firstName, lastName, departments }, { new: true }).populate('departments');
    if (!emp) return res.status(404).json({ error: 'Not found' });
    res.json(emp);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete
router.delete('/:id', async (req, res) => {
  try {
    const emp = await Employee.findByIdAndDelete(req.params.id);
    if (!emp) return res.status(404).json({ error: 'Not found' });
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
