
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useEffect, useState } from 'react';
import { useChartAnimation } from '@/hooks/useChartAnimation';
import { fileTypesTransmittedData } from '@/data/researchData';

const FileTypesTransmittedChart = () => {
  const { chartRef, animate } = useChartAnimation();
  const [animatedData, setAnimatedData] = useState(
    fileTypesTransmittedData.map(item => ({ ...item, value: 0 }))
  );
  const [chartHeight, setChartHeight] = useState(256); // Default height
  const [isMobile, setIsMobile] = useState(false);
  
  // Check for mobile viewport and adjust chart dimensions
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setChartHeight(mobile ? 200 : 256); // Smaller height on mobile
    };
    
    handleResize(); // Set initial values
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (animate) {
      // Animate each bar with slight delay
      fileTypesTransmittedData.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, value: item.value } : d
            )
          );
        }, index * 300); // Stagger animation
      });
    }
  }, [animate]);

  return (
    <div className="w-full h-full" ref={chartRef}>
      <ResponsiveContainer width="100%" height={chartHeight}>
        <BarChart
          data={animatedData}
          margin={
            isMobile ? 
            { top: 10, right: 10, left: 10, bottom: 30 } : 
            { top: 20, right: 30, left: 20, bottom: 5 }
          }
          barSize={isMobile ? 40 : 60}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          <XAxis 
            dataKey="name" 
            label={isMobile ? null : { 
              value: 'File Type', 
              position: 'insideBottom',
              offset: -5 
            }}
            tick={{ fontSize: isMobile ? 10 : 12 }}
            tickMargin={isMobile ? 5 : 10}
          />
          <YAxis 
            label={isMobile ? null : { 
              value: 'Count', 
              angle: -90, 
              position: 'insideLeft',
              offset: -5
            }}
            tick={{ fontSize: isMobile ? 10 : 12 }}
            tickMargin={isMobile ? 5 : 10}
          />
          <Tooltip 
            formatter={(value) => [`${value} files`, 'Count']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Bar 
            dataKey="value" 
            name="Count"
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
          >
            {animatedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            <LabelList 
              dataKey="value" 
              position="top" 
              fill="#666" 
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default FileTypesTransmittedChart;
