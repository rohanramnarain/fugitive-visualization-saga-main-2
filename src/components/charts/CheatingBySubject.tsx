
import { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Sector } from 'recharts';
import { useChartAnimation } from '@/hooks/useChartAnimation';

const data = [
  { name: 'Computer Science', value: 8, color: '#3b82f6' },
  { name: 'Mathematics', value: 6, color: '#8b5cf6' },
  { name: 'Physics', value: 5, color: '#ec4899' },
  { name: 'Chemistry', value: 4, color: '#f97316' },
  { name: 'Biology', value: 3, color: '#10b981' }
];

const renderActiveShape = (props: any) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, percent, value
  } = props;

  return (
    <g>
      <text x={cx} y={cy - 24} dy={8} textAnchor="middle" fill="#333" fontWeight="bold" fontSize="14">
        {payload.name}
      </text>
      <text x={cx} y={cy + 24} dy={8} textAnchor="middle" fill="#666" fontSize="13">
        {`${value} incidents (${(percent * 100).toFixed(0)}%)`}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 10}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 15}
        outerRadius={outerRadius + 18}
        fill={fill}
      />
    </g>
  );
};

const CheatingBySubject = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { chartRef, animate } = useChartAnimation();
  
  const [animatedData, setAnimatedData] = useState(
    data.map(item => ({ ...item, value: 0 }))
  );

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index);
  };
  
  useEffect(() => {
    if (animate) {
      // Animate all pie slices together with a slight delay
      setTimeout(() => {
        setAnimatedData(data);
      }, 300);
    }
  }, [animate]);

  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal shadow-md border border-blue-light/20 relative">
      <div className="h-[400px] w-full" ref={chartRef}>
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              data={animatedData}
              cx="50%"
              cy="50%"
              innerRadius={90}
              outerRadius={120}
              dataKey="value"
              onMouseEnter={onPieEnter}
              paddingAngle={2}
              startAngle={90}
              endAngle={-270}
              animationBegin={0}
              animationDuration={1200}
            >
              {animatedData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CheatingBySubject;
