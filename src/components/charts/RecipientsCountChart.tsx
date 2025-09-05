
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useEffect, useState } from 'react';
import { useChartAnimation } from '@/hooks/useChartAnimation';
import { recipientsData } from '@/data/researchData';

const RecipientsCountChart = () => {
  const { chartRef, animate } = useChartAnimation();
  const [animatedData, setAnimatedData] = useState(
    recipientsData.map(item => ({ ...item, value: 0 }))
  );

  useEffect(() => {
    if (animate) {
      // Animate each bar with a staggered delay
      recipientsData.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, value: item.value } : d
            )
          );
        }, index * 200);
      });
    }
  }, [animate]);

  return (
    <div className="h-64 w-full" ref={chartRef}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={animatedData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          <XAxis 
            dataKey="count" 
            label={{ 
              value: 'Number of Recipients', 
              position: 'insideBottom',
              offset: -5 
            }} 
          />
          <YAxis 
            label={{ 
              value: 'Frequency', 
              angle: -90, 
              position: 'insideLeft',
              offset: -5
            }} 
          />
          <Tooltip 
            formatter={(value) => [`${value} transmissions`, 'Frequency']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Bar 
            dataKey="value" 
            name="Frequency"
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
          >
            {animatedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            <LabelList dataKey="value" position="top" fill="#666" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default RecipientsCountChart;
