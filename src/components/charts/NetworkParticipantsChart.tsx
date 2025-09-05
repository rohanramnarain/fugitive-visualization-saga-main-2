
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useEffect, useState } from 'react';
import { useChartAnimation } from '@/hooks/useChartAnimation';
import { networkParticipantsData } from '@/data/researchData';

const NetworkParticipantsChart = () => {
  const { chartRef, animate } = useChartAnimation();
  const [animatedData, setAnimatedData] = useState(
    networkParticipantsData.map(item => ({ ...item, activity: 0 }))
  );
  const [chartHeight, setChartHeight] = useState(320);
  const [isMobile, setIsMobile] = useState(false);
  
  // Check for mobile viewport and adjust chart dimensions
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setChartHeight(mobile ? 280 : 320);
    };
    
    handleResize(); // Set initial values
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (animate) {
      // Animate with a staggered delay
      networkParticipantsData.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, activity: item.activity } : d
            )
          );
        }, index * 50); // Short stagger for smooth animation with many bars
      });
    }
  }, [animate]);

  return (
    <div className="w-full h-full" ref={chartRef}>
      <ResponsiveContainer width="100%" height={chartHeight}>
        <BarChart
          data={animatedData}
          layout="vertical"
          margin={
            isMobile ? 
            { top: 10, right: 10, left: 40, bottom: 30 } : 
            { top: 20, right: 30, left: 60, bottom: 35 }
          }
          barSize={isMobile ? 12 : 16}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} opacity={0.3} />
          <XAxis 
            type="number"
            domain={[0, 10]}
            label={{ 
              value: 'Number of Materials Shared', 
              position: 'insideBottom',
              offset: -5,
              style: { textAnchor: 'middle', fontSize: isMobile ? 10 : 12 }
            }}
            tick={{ fontSize: isMobile ? 10 : 12 }}
          />
          <YAxis 
            dataKey="id"
            type="category"
            label={{ 
              value: 'Participant ID', 
              angle: -90, 
              position: 'insideLeft',
              offset: -40,
              style: { textAnchor: 'middle', fontSize: isMobile ? 10 : 12 }
            }}
            tick={{ fontSize: isMobile ? 10 : 12 }}
            width={isMobile ? 30 : 50}
          />
          <Tooltip 
            formatter={(value) => [`Materials Shared: ${value}`, 'Count']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
            cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
          />
          <Bar 
            dataKey="activity" 
            radius={[0, 4, 4, 0]}
            animationDuration={1000}
          >
            {animatedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            {!isMobile && (
              <LabelList 
                dataKey="activity" 
                position="right" 
                fill="#666" 
                style={{ fontSize: 12 }}
              />
            )}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default NetworkParticipantsChart;
