// Consolidated research data for AirDrop cheating network visualization
// This file centralizes all data used across different visualizations to ensure consistency

// The 17 participants in the study
export const participants = [
  { id: '1', name: 'P1', yearLevel: 'Junior', activity: 8, connections: 5, isHighlyActive: true },
  { id: '2', name: 'P2', yearLevel: 'Junior', activity: 6, connections: 3, isHighlyActive: false },
  { id: '3', name: 'P3', yearLevel: 'Sophomore', activity: 2, connections: 1, isHighlyActive: false },
  { id: '4', name: 'P4', yearLevel: 'Junior', activity: 7, connections: 4, isHighlyActive: true },
  { id: '5', name: 'P5', yearLevel: 'Junior', activity: 9, connections: 5, isHighlyActive: true },
  { id: '6', name: 'P6', yearLevel: 'Sophomore', activity: 4, connections: 2, isHighlyActive: false },
  { id: '7', name: 'P7', yearLevel: 'Freshman', activity: 3, connections: 2, isHighlyActive: false },
  { id: '8', name: 'P8', yearLevel: 'Sophomore', activity: 5, connections: 3, isHighlyActive: false },
  { id: '9', name: 'P9', yearLevel: 'Sophomore', activity: 6, connections: 3, isHighlyActive: false },
  { id: '10', name: 'P10', yearLevel: 'Junior', activity: 7, connections: 4, isHighlyActive: true },
  { id: '11', name: 'P11', yearLevel: 'Freshman', activity: 1, connections: 1, isHighlyActive: false },
  { id: '12', name: 'P12', yearLevel: 'Sophomore', activity: 4, connections: 2, isHighlyActive: false },
  { id: '13', name: 'P13', yearLevel: 'Junior', activity: 8, connections: 5, isHighlyActive: true },
  { id: '14', name: 'P14', yearLevel: 'Sophomore', activity: 5, connections: 3, isHighlyActive: false },
  { id: '15', name: 'P15', yearLevel: 'Senior', activity: 3, connections: 2, isHighlyActive: false },
  { id: '16', name: 'P16', yearLevel: 'Senior', activity: 6, connections: 3, isHighlyActive: false },
  { id: '17', name: 'P17', yearLevel: 'Junior', activity: 2, connections: 1, isHighlyActive: false },
];

// Year level distribution
export const participantsByYear = [
  { year: 'Junior', count: 7 },
  { year: 'Sophomore', count: 6 },
  { year: 'Senior', count: 2 },
  { year: 'Freshman', count: 2 },
];

// Locations where cheating occurred
export const cheatingByBuilding = [
  { location: 'Music Hall', count: 6 },
  { location: 'Engineering Hall', count: 4 },
  { location: 'Science Center', count: 3 },
  { location: 'Humanities Hall', count: 3 },
  { location: 'Business Building', count: 1 },
];

// Subject distribution of cheating incidents
export const cheatingBySubject = [
  { subject: 'Mathematics', count: 7 },
  { subject: 'Computer Science', count: 5 },
  { subject: 'Physics', count: 4 },
  { subject: 'Chemistry', count: 3 },
  { subject: 'Biology', count: 2 },
  { subject: 'Engineering', count: 2 },
  { subject: 'Business', count: 1 },
  { subject: 'Music Theory', count: 1 },
  { subject: 'Psychology', count: 1 },
  { subject: 'Other', count: 1 },
];

// Transmission types
export const transmissionTypeData = [
  { name: 'OneWay', value: 10, color: '#22c55e' },
  { name: 'TwoWay', value: 7, color: '#E5DEFF' }
];

// Time of day when cheating occurred
export const timeOfDayData = [
  { name: 'Morning', value: 52.9, color: '#3b82f6' },
  { name: 'Afternoon', value: 17.6, color: '#22c55e' },
  { name: 'Evening', value: 29.4, color: '#f97316' }
];

// Number of recipients per transmission
export const recipientsData = [
  { count: '1', value: 6, color: '#3b82f6' },
  { count: '2', value: 4, color: '#60a5fa' },
  { count: '3', value: 2, color: '#93c5fd' },
  { count: '4+', value: 1, color: '#bfdbfe' },
];

// Cheating techniques used
export const cheatingTechniquesData = [
  { name: 'Exam Solutions', value: 38 },
  { name: 'Answer Keys', value: 27 },
  { name: 'Assignment Help', value: 19 },
  { name: 'Quiz Answers', value: 11 },
  { name: 'Lab Reports', value: 5 },
];

// File types transmitted across the network
export const fileTypesTransmittedData = [
  { name: 'PDF', value: 14, color: '#ef4444' },
  { name: 'Word Doc', value: 8, color: '#3b82f6' },
  { name: 'Image', value: 6, color: '#10b981' },
  { name: 'Spreadsheet', value: 4, color: '#f59e0b' },
  { name: 'Text File', value: 2, color: '#8b5cf6' }
];

// Network participant activity levels for visualization
// The "activity" value represents the number of materials shared by each participant
export const networkParticipantsData = participants.map(p => ({
  id: p.id,
  activity: p.activity, // Number of materials shared
  connections: p.connections,
  color: p.isHighlyActive ? '#2563eb' : 
         p.activity > 5 ? '#3b82f6' : 
         p.activity > 3 ? '#60a5fa' : 
         p.activity > 1 ? '#93c5fd' : '#bfdbfe'
}));

// Summary statistics
export const networkStats = {
  totalParticipants: 17,
  totalTransmissions: 27,
  highActivityParticipants: 4,
  mediumActivityParticipants: 6,
  lowActivityParticipants: 7,
  oneWayTransmissions: 10,
  twoWayTransmissions: 7,
  averageConnections: 3.2,
};
