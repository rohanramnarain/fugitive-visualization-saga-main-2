
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const yearData = [
  { year: 'Freshman', count: 2, color: '#3b82f6' },
  { year: 'Sophomore', count: 4, color: '#60a5fa' },
  { year: 'Junior', count: 7, color: '#93c5fd' },
  { year: 'Senior', count: 3, color: '#bfdbfe' },
];

const ParticipantsByYearChart = () => {
  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Participants by Year Level</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={yearData}
            margin={{ top: 20, right: 10, left: 10, bottom: 20 }}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
            <XAxis 
              dataKey="year" 
              axisLine={{ stroke: '#aaa' }}
              tickLine={false}
              tick={{ fill: '#666' }}
            />
            <YAxis 
              axisLine={{ stroke: '#aaa' }}
              tickLine={false}
              tick={{ fill: '#666' }}
              domain={[0, 8]}
              ticks={[0, 2, 4, 6, 8]}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
              contentStyle={{ 
                background: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid #e0e0e0',
                borderRadius: '8px'
              }}
              formatter={(value) => [`${value} students`, 'Count']}
            />
            <Bar 
              dataKey="count" 
              name="Students" 
              radius={[4, 4, 0, 0]}
            >
              {yearData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <LabelList dataKey="count" position="top" fill="#6366f1" fontWeight="bold" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm mt-6 text-gray-dark">Distribution of participants involved in AirDrop-based academic dishonesty incidents by their year level.</p>
    </div>
  );
};

export default ParticipantsByYearChart;
