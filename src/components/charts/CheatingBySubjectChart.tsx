
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const cheatingBySubjectData = [
  { subject: 'Psychology', count: 4, color: '#D3E4FD' },
  { subject: 'Computer Science', count: 2, color: '#7EB6F7' },
  { subject: 'Calculus', count: 2, color: '#7EB6F7' },
  { subject: 'Business Ethics', count: 2, color: '#5D9DF6' },
  { subject: 'Chemistry', count: 2, color: '#5D9DF6' },
  { subject: 'Biology', count: 1, color: '#3A85F4' },
  { subject: 'Music Theory', count: 1, color: '#3A85F4' },
  { subject: 'Economics', count: 1, color: '#2D6BCF' },
  { subject: 'Literature', count: 1, color: '#2D6BCF' },
  { subject: 'Sociology', count: 1, color: '#1F5AB8' }
];

const CheatingBySubjectChart = () => {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={cheatingBySubjectData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 80, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3} />
          <XAxis 
            type="number" 
            domain={[0, 'dataMax + 0.5']}
            label={{ value: 'Number of Incidents', position: 'insideBottom', offset: -5 }}
          />
          <YAxis 
            type="category" 
            dataKey="subject" 
            width={80}
            tick={{ fontSize: 12 }}
          />
          <Tooltip
            formatter={(value) => [`${value} incidents`, 'Count']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Bar 
            dataKey="count" 
            name="Incidents"
            radius={[0, 4, 4, 0]}
          >
            {cheatingBySubjectData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            <LabelList dataKey="count" position="right" fill="#666" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CheatingBySubjectChart;
