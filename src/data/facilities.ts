export type Facility = {
  id: string;
  name: string;
  type: string;
  shortCode: string;
  setupNote: string;
};

// These are the four agreed starting facilities. Capacities, equipment,
// opening hours and sharing rules must be entered/approved by the college.
export const initialFacilities: Facility[] = [
  {
    id: 'computer-lab-01',
    name: 'Computer Lab 01',
    type: 'Computer laboratory',
    shortCode: 'CL-01',
    setupNote: 'Capacity and equipment to be recorded',
  },
  {
    id: 'computer-lab-02',
    name: 'Computer Lab 02',
    type: 'Computer laboratory',
    shortCode: 'CL-02',
    setupNote: 'Capacity and equipment to be recorded',
  },
  {
    id: 'seminar-hall',
    name: 'Seminar Hall',
    type: 'Seminar / presentation space',
    shortCode: 'SH-01',
    setupNote: 'Capacity and equipment to be recorded',
  },
  {
    id: 'auditorium-avt',
    name: 'Auditorium (AVT)',
    type: 'Auditorium',
    shortCode: 'AVT-01',
    setupNote: 'Capacity and equipment to be recorded',
  },
];
