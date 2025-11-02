const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Department = require('./models/Department');
const Employee = require('./models/Employee');

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/apollonia';

const departments = [
  'General Dentistry',
  'Pediatric Dentistry',
  'Restorative Dentistry',
  'Surgery',
  'Orthodontics'
];

const employees = [
  { firstName: 'Lisa', lastName: 'Harris', departments: ['Restorative Dentistry','Orthodontics'] },
  { firstName: 'Alfred', lastName: 'Christensen', departments: ['General Dentistry'] },
  { firstName: 'John', lastName: 'Dudley', departments: ['General Dentistry'] },
  { firstName: 'Danny', lastName: 'Perez', departments: ['Restorative Dentistry'] },
  { firstName: 'Sarah', lastName: 'Alvarez', departments: ['Pediatric Dentistry'] },
  { firstName: 'Constance', lastName: 'Smith', departments: ['Surgery'] },
  { firstName: 'Travis', lastName: 'Combs', departments: [] },
  { firstName: 'Francisco', lastName: 'Willard', departments: ['Pediatric Dentistry'] },
  { firstName: 'Janet', lastName: 'Doe', departments: ['General Dentistry'] },
  { firstName: 'Leslie', lastName: 'Roche', departments: ['Orthodontics'] }
];

async function seed() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to Mongo for seeding');

  // Clear existing minimal data - be careful in prod
  await Employee.deleteMany({});
  await Department.deleteMany({});

  const createdDepts = {};
  for (const name of departments) {
    const d = await Department.create({ name });
    createdDepts[name] = d;
  }

  for (const e of employees) {
    const deptIds = (e.departments || []).map(dn => createdDepts[dn]?._id).filter(Boolean);
    await Employee.create({ firstName: e.firstName, lastName: e.lastName, departments: deptIds });
  }

  console.log('Seeding complete');
  mongoose.disconnect();
}

seed().catch(err => {
  console.error('Seeding error', err);
  process.exit(1);
});
