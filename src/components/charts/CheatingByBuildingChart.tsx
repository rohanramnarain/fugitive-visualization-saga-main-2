
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';

const buildingData = [
  { building: 'Science Hall', count: 6, color: '#3b82f6' },
  { building: 'Library', count: 5, color: '#60a5fa' },
  { building: 'Student Center', count: 4, color: '#93c5fd' },
  { building: 'Arts Building', count: 3, color: '#bfdbfe' },
  { building: 'Engineering', count: 2, color: '#dbeafe' },
];

const CheatingByBuildingChart = () => {
  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Cheating by Building</h3>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={buildingData}
            layout="vertical"
            margin={{ top: 5, right: 30, left: 100, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3} />
            <XAxis 
              type="number" 
              domain={[0, 'dataMax + 0.5']}
              label={{ value: 'Incidents', position: 'insideBottom', offset: -5 }}
            />
            <YAxis 
              type="category" 
              dataKey="building" 
              width={100}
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
              {buildingData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <LabelList dataKey="count" position="right" fill="#666" />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm mt-6 text-gray-dark">This chart shows which campus buildings have the highest frequency of detected AirDrop cheating incidents.</p>
    </div>
  );
};

export default CheatingByBuildingChart;
