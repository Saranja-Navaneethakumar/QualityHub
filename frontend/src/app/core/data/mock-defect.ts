import { Defect } from '../models/defect.model';

export const MOCK_DEFECTS: Defect[] = [
  {
    id: 1,
    title: 'Login fails with valid credentials',
    description: 'Users cannot log in using valid credentials.',
    severity: 'Critical',
    status: 'Open',
    assignedTo: 'Alex Morgan',
    createdAt: '2026-11-20'
  },
  {
    id: 2,
    title: 'Dashboard loading slowly',
    description: 'Dashboard takes more than 10 seconds to load.',
    severity: 'High',
    status: 'In Progress',
    assignedTo: 'Sarah Wilson',
    createdAt: '2026-11-21'
  },
  {
    id: 3,
    title: 'Incorrect validation message',
    description: 'Incorrect error message appears on the registration form.',
    severity: 'Medium',
    status: 'Open',
    assignedTo: 'James Taylor',
    createdAt: '2026-11-22'
  },
  {
    id: 4,
    title: 'Navigation menu alignment',
    description: 'Navigation menu is misaligned on mobile devices.',
    severity: 'Low',
    status: 'Resolved',
    assignedTo: 'Emily Brown',
    createdAt: '2026-11-23'
  },
  {
    id: 5,
    title: 'Export report button not working',
    description: 'Clicking the export button does not generate a report.',
    severity: 'High',
    status: 'Open',
    assignedTo: 'Daniel Smith',
    createdAt: '2026-11-24'
  }
];