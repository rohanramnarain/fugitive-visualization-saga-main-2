
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useChartAnimation } from '@/hooks/useChartAnimation';

const cheatingTechniquesData = [
  { technique: 'Partial Answers', count: 5, color: '#4c1d95' },
  { technique: 'Essay Outlines', count: 4, color: '#1e40af' },
  { technique: 'Full Solutions', count: 3, color: '#0f766e' },
  { technique: 'Code Snippets', count: 3, color: '#15803d' },
  { technique: 'Multiple Choice Hints', count: 2, color: '#65a30d' }
];

const CheatingTechniquesChart = () => {
  const [chartHeight, setChartHeight] = useState(320);
  const [barSize, setBarSize] = useState(35);
  const [isMobile, setIsMobile] = useState(false);
  const { chartRef, animate } = useChartAnimation();
  
  const [animatedData, setAnimatedData] = useState(
    cheatingTechniquesData.map(item => ({ ...item, count: 0 }))
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setChartHeight(mobile ? 260 : 320);
      setBarSize(mobile ? 25 : 35);
    };
    
    handleResize(); // Set initial values
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  useEffect(() => {
    if (animate) {
      // Animate each bar with a staggered delay
      cheatingTechniquesData.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, count: item.count } : d
            )
          );
        }, index * 150);
      });
    }
  }, [animate]);

  return (
    <div className="h-full w-full" ref={chartRef}>
      <ResponsiveContainer width="100%" height={chartHeight}>
        <BarChart
          data={animatedData}
          layout={isMobile ? "vertical" : "horizontal"}
          margin={isMobile ? 
            { top: 10, right: 10, left: 80, bottom: 20 } : 
            { top: 20, right: 20, left: 20, bottom: 80 }
          }
          barSize={barSize}
        >
          <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
          {isMobile ? (
            <>
              <YAxis 
                type="category"
                dataKey="technique" 
                width={80}
                tick={{ fontSize: 10 }}
              />
              <XAxis 
                type="number"
                domain={[0, 'dataMax + 0.5']}
                tick={{ fontSize: 10 }}
              />
            </>
          ) : (
            <>
              <XAxis 
                dataKey="technique" 
                angle={-45}
                textAnchor="end"
                height={80}
                tick={{ fontSize: 11 }}
                interval={0}
              />
              <YAxis 
                domain={[0, 'dataMax + 0.5']}
                label={{ 
                  value: 'Count', 
                  angle: -90, 
                  position: 'insideLeft',
                  offset: -5,
                  fontSize: 12
                }}
              />
            </>
          )}
          <Tooltip
            formatter={(value) => [`${value} instances`, 'Count']}
            contentStyle={{
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              borderRadius: '8px',
              border: '1px solid #e0e0e0',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}
          />
          <Bar 
            dataKey="count" 
            name="Instances"
            radius={[4, 4, 0, 0]}
            animationDuration={1000}
          >
            {animatedData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
            <LabelList 
              dataKey="count" 
              position={isMobile ? "right" : "top"} 
              fill="#666" 
              fontSize={12}
            />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CheatingTechniquesChart;
