
import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, LabelList } from 'recharts';
import { useChartAnimation } from '@/hooks/useChartAnimation';

const analysisData = [
  { label: 'High Degree Centrality', value: 3, color: '#3b82f6' },
  { label: 'Bridging Nodes', value: 2, color: '#60a5fa' },
  { label: 'Isolated Pairs', value: 4, color: '#93c5fd' },
  { label: 'Dense Clusters', value: 1, color: '#2563eb' }
];

const NetworkAnalysis = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [chartHeight, setChartHeight] = useState(300);
  const { chartRef, animate } = useChartAnimation();
  
  // Create animated data state
  const [animatedData, setAnimatedData] = useState(
    analysisData.map(item => ({ ...item, value: 0 }))
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 640;
      setIsMobile(mobile);
      setChartHeight(mobile ? 400 : 300); // Increased height for mobile
    };
    
    handleResize(); // Set initial values
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  useEffect(() => {
    if (animate) {
      // Animate each bar with slight delay between them
      analysisData.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, value: item.value } : d
            )
          );
        }, index * 200); // Stagger animation by 200ms
      });
    }
  }, [animate]);

  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Network Structure Analysis</h3>
      <div className="h-full w-full mx-auto" ref={chartRef}>
        <ResponsiveContainer width="100%" height={chartHeight}>
          <BarChart
            data={animatedData}
            layout={isMobile ? "vertical" : "horizontal"}
            margin={isMobile ? 
              { top: 10, right: 60, left: 10, bottom: 20 } : 
              { top: 20, right: 30, left: 20, bottom: 80 }
            }
            barSize={isMobile ? 20 : 60}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.3} />
            {isMobile ? (
              <>
                <YAxis 
                  type="category"
                  dataKey="label" 
                  width={130}
                  tick={{ fontSize: 12 }}
                  tickMargin={5}
                />
                <XAxis 
                  type="number"
                  domain={[0, 5]}
                  tick={{ fontSize: 12 }}
                />
              </>
            ) : (
              <>
                <XAxis 
                  dataKey="label" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                  tick={{ fontSize: 11 }}
                  interval={0}
                  tickMargin={10}
                />
                <YAxis 
                  domain={[0, 5]}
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
              dataKey="value" 
              name="Instances"
              radius={[4, 4, 0, 0]}
              animationDuration={1000}
            >
              {animatedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
              <LabelList 
                dataKey="value" 
                position={isMobile ? "right" : "top"} 
                fill="#666" 
                fontSize={12}
                fontWeight="bold"
                offset={10}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="text-sm mt-6 text-gray-dark">Analysis of network structures identified in the AirDrop cheating ecosystem reveals several key patterns, including high-degree central nodes acting as distributors, bridging nodes connecting otherwise separate groups, isolated pairs for direct exchanges, and dense clusters of connected students.</p>
    </div>
  );
};

export default NetworkAnalysis;
