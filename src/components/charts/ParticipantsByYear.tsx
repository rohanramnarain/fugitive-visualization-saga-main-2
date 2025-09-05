
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  LabelList
} from 'recharts';
import { useEffect, useState } from 'react';
import { useChartAnimation } from '@/hooks/useChartAnimation';

interface ParticipantsByYearProps {
  data: Array<{
    year: string;
    count: number;
  }>;
}

const ParticipantsByYear = ({ data }: ParticipantsByYearProps) => {
  const [chartHeight, setChartHeight] = useState(260);
  const { chartRef, animate } = useChartAnimation();
  
  const [animatedData, setAnimatedData] = useState(
    data.map(item => ({ ...item, count: 0 }))
  );

  // Adjust chart height based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setChartHeight(220);
      } else {
        setChartHeight(260);
      }
    };
    
    handleResize(); // Set initial size
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);
  
  useEffect(() => {
    if (animate) {
      // Animate each bar with a staggered delay
      data.forEach((item, index) => {
        setTimeout(() => {
          setAnimatedData(prev => 
            prev.map((d, i) => 
              i === index ? { ...d, count: item.count } : d
            )
          );
        }, index * 200);
      });
    }
  }, [animate]);

  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal reveal-delay-200 shadow-md border border-blue-light/20">
      <h3 className="text-lg sm:text-xl font-semibold mb-3 sm:mb-6 text-blue-dark">Distribution of Participants by Year Level</h3>
      <div style={{ height: chartHeight }} className="w-full mt-2 sm:mt-4 reveal" ref={chartRef}>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={animatedData}
            margin={{ 
              top: 20, 
              right: 10, 
              left: 5, 
              bottom: 20 
            }}
            barSize={window.innerWidth < 640 ? 30 : 40}
          >
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e0e0e0" />
            <XAxis 
              dataKey="year" 
              axisLine={{ stroke: '#aaa' }}
              tickLine={false}
              tick={{ fill: '#666', fontSize: window.innerWidth < 640 ? 10 : 12 }}
              tickMargin={5}
            />
            <YAxis 
              axisLine={{ stroke: '#aaa' }}
              tickLine={false}
              tick={{ fill: '#666', fontSize: window.innerWidth < 640 ? 10 : 12 }}
              domain={[0, 8]}
              ticks={[0, 2, 4, 6, 8]}
            />
            <Tooltip 
              cursor={{ fill: 'rgba(0, 0, 0, 0.05)' }}
              contentStyle={{ 
                background: 'rgba(255, 255, 255, 0.9)',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                fontSize: window.innerWidth < 640 ? '12px' : '14px',
              }}
              formatter={(value) => [`${value} students`, 'Count']}
            />
            <Bar 
              dataKey="count" 
              name="Students" 
              radius={[4, 4, 0, 0]}
              animationDuration={1000}
            >
              {animatedData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`url(#colorGradient${index})`} 
                />
              ))}
              <LabelList 
                dataKey="count" 
                position="top" 
                fill="#6366f1" 
                fontWeight="bold" 
                fontSize={window.innerWidth < 640 ? 12 : 14}
              />
            </Bar>
            <defs>
              {data.map((_, index) => (
                <linearGradient 
                  key={`colorGradient${index}`}
                  id={`colorGradient${index}`} 
                  x1="0" y1="0" x2="0" y2="1"
                >
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.6}/>
                </linearGradient>
              ))}
            </defs>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ParticipantsByYear;
