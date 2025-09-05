
import { useRef } from 'react';
import AnimatedCounter from '../AnimatedCounter';

interface CheatsByBuildingProps {
  data: Array<{
    location: string;
    count: number;
  }>;
}

const CheatsByBuilding = ({ data }: CheatsByBuildingProps) => {
  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20 relative">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Frequency of Cheating by Building</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.location} className="reveal" style={{ transitionDelay: `${index * 100}ms` }}>
            <div className="flex justify-between items-center mb-1">
              <span>{item.location}</span>
              <AnimatedCounter end={item.count} suffix=" incident(s)" />
            </div>
            <div className="w-full bg-gray-light h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue to-blue-light h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: "0%", 
                  transitionDelay: `${index * 100 + 500}ms`,
                }}
                ref={(el) => {
                  if (el) {
                    setTimeout(() => {
                      el.style.width = `${(item.count / 6) * 100}%`;
                    }, 100);
                  }
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CheatsByBuilding;
