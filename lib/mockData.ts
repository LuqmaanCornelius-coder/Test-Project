export type BookingStatus = 'Pending' | 'Confirmed' | 'Assigned' | 'In Progress' | 'Completed' | 'Cancelled';

export const dashboardStats = [
  { label: 'Today’s Bookings', value: 32, trend: '+12%' },
  { label: 'Drivers On Duty', value: 18, trend: '+8%' },
  { label: 'Vehicles Assigned', value: 14, trend: '+5%' },
  { label: 'Outstanding Invoices', value: 9, trend: '-4%' },
];

export const activeBookings = [
  {
    invoice: 'INV-2026-0011',
    customer: 'Apex Tours',
    driver: 'Maria Santos',
    vehicle: 'VW Crafter 2021',
    pickup: 'Airport Terminal 2',
    dropoff: 'City Central Hotel',
    status: 'In Progress' as BookingStatus,
    date: '2026-05-13',
  },
  {
    invoice: 'INV-2026-0016',
    customer: 'Solar Travel',
    driver: 'Jacob Mokoena',
    vehicle: 'Mercedes Sprinter',
    pickup: 'Nelspruit Airport',
    dropoff: 'Kruger Lodge',
    status: 'Assigned' as BookingStatus,
    date: '2026-05-13',
  },
];

export const fleet = [
  {
    reg: 'PT-9574',
    model: 'Toyota Quantum 2023',
    status: 'Available',
    licenseExpiry: '2026-11-08',
    insuranceExpiry: '2026-09-26',
    mileage: '112,400 km',
  },
  {
    reg: 'MB-1207',
    model: 'Mercedes Sprinter 2022',
    status: 'In Service',
    licenseExpiry: '2026-08-12',
    insuranceExpiry: '2026-07-15',
    mileage: '94,200 km',
  },
];

export const drivers = [
  {
    name: 'David Khumalo',
    phone: '+27 82 652 1731',
    status: 'On Duty',
    licenseExpiry: '2026-12-14',
    pdlExpiry: '2026-10-20',
  },
  {
    name: 'Leila Ndlovu',
    phone: '+27 79 442 0014',
    status: 'Available',
    licenseExpiry: '2027-01-08',
    pdlExpiry: '2026-11-05',
  },
];

export const inspectionAlerts = [
  {
    title: 'Engine oil check pending',
    vehicle: 'PT-9574',
    due: 'Today',
  },
  {
    title: 'License renewal due',
    vehicle: 'MB-1207',
    due: '6 days',
  },
];

export const revenueSummary = [
  { label: 'Jan', value: 86000 },
  { label: 'Feb', value: 102000 },
  { label: 'Mar', value: 118000 },
  { label: 'Apr', value: 93000 },
  { label: 'May', value: 112000 },
];
