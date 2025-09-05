
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { useEffect, useState } from 'react';
import { useChartAnimation } from '@/hooks/useChartAnimation';
import { timeOfDayData } from '@/data/researchData';

const TimeOfDayChart = () => {
  const { chartRef, animate } = useChartAnimation();
  const [animatedData, setAnimatedData] = useState(
    timeOfDayData.map(item => ({ ...item, value: 0 }))
  );
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile devices and set state
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    
    handleResize(); // Set initial value
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (animate) {
      // Animate all pie slices together with a slight delay after component is visible
      setTimeout(() => {
        setAnimatedData(timeOfDayData);
      }, 300);
    }
  }, [animate]);

  // Custom label renderer that hides labels on mobile
  const renderCustomizedLabel = ({ name, percent }) => {
    if (isMobile) return null; // Don't show labels on mobile
    return `${name}: ${(percent * 100).toFixed(1)}%`;
  };

  return (
    <div className="h-[280px] sm:h-[300px] w-full" ref={chartRef}>
      <ResponsiveContainer width="100%" height="100%">
        <PieChart margin={{ top: 10, right: 10, bottom: 10, left: 10 }}>
          <Pie
            data={animatedData}
            cx="50%"
            cy="50%"
            labelLine={!isMobile}
            outerRadius={isMobile ? 70 : 80}
            fill="#8884d8"
            dataKey="value"
            label={renderCustomizedLabel}
            animationDuration={1000}
            animationBegin={0}
          >
            {animatedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            formatter={(value) => `${value}%`}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Legend 
            verticalAlign="bottom" 
            layout="horizontal" 
            iconSize={isMobile ? 8 : 10}
            wrapperStyle={{ 
              paddingTop: isMobile ? 5 : 10, 
              fontSize: isMobile ? '10px' : '12px',
              width: '100%'
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TimeOfDayChart;
