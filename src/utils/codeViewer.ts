
import { ComponentType } from 'react';

interface ComponentCodeMap {
  [key: string]: string;
}

// This function will be used to get component code
export const getComponentCode = (componentName: string): string => {
  const componentCodes: ComponentCodeMap = {
    KeyFindings: `import { useAnimation } from '@/hooks/useAnimation';
import CheatsByBuilding from './charts/CheatsByBuilding';
import ParticipantsByYear from './charts/ParticipantsByYear';
import CheatingBySubject from './charts/CheatingBySubject';
import SectionTitle from './charts/SectionTitle';
import { cheatingByBuilding, participantsByYear } from '@/data/researchData';

const KeyFindings = () => {
  const { elementRef } = useAnimation({
    threshold: 0.1,
    staggerChildren: true
  });
  
  return (
    <div 
      ref={elementRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold section-heading-center">Key Findings</h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Our research uncovered patterns in how AirDrop is used for academic cheating,
            including locations, participant demographics, and subject distribution.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 mb-8 sm:mb-12 md:mb-16">
          <CheatsByBuilding data={cheatingByBuilding} />
          <ParticipantsByYear data={participantsByYear} />
        </div>
        
        <div className="mb-8 sm:mb-12 md:mb-16">
          <SectionTitle 
            title="Cheating Incidents by Subject" 
            description="The distribution of reported AirDrop cheating incidents across academic subjects"
          />
          <div className="max-w-4xl mx-auto">
            <CheatingBySubject />
          </div>
        </div>
      </div>
    </div>
  );
};

export default KeyFindings;`,

    Introduction: `import { useAnimation } from '@/hooks/useAnimation';

const Introduction = () => {
  const { elementRef } = useAnimation({
    threshold: 0.1,
    staggerChildren: true,
    staggerDelay: 100
  });
  
  return (
    <div 
      ref={elementRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold section-heading">
              Understanding AirDrop Technology
            </h2>
          </div>
          
          <div className="space-y-6">
            <p className="reveal">
              Apple first introduced AirDrop on macOS in 2011 and later brought the functionality to iOS devices with the release of iOS 7 in 2013. Over subsequent iOS updates, Apple refined AirDrop's ease of use and security settings, making it a standard feature on all iPhones that support iOS 7 or later. Today, AirDrop is an integral part of Apple's ecosystem, allowing seamless sharing across iPhones, iPads, and Macs.
            </p>
            
            <p className="reveal reveal-delay-100">
              When users enable AirDrop on an iPhone, the device activates Bluetooth for proximity detection. This allows the iPhone to scan for other Apple devices within roughly 30 feet (9 meters). Two primary visibility modes are available. In the first mode, called Contacts Only, only people in the user's contacts list can see and receive AirDrop requests. In the second mode, called Everyone, all nearby Apple devices can discover the user's device for AirDrop. There is also a third mode, known as Receiving Off, which disables AirDrop discovery altogether and prevents incoming requests.
            </p>
            
            <p className="reveal reveal-delay-200">
              After establishing the initial pairing via Bluetooth, AirDrop automatically creates a direct, peer-to-peer Wi-Fi link between the sender's device and the receiver's device. This method bypasses cellular data or public Wi-Fi networks and reduces reliance on third-party infrastructure. By using this direct connection, AirDrop generally achieves faster speeds than Bluetooth-based file sharing, which is especially noticeable when transferring large files such as videos or entire photo albums.
            </p>
          </div>
        </div>
        
        <div>
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
            <h3 className="text-xl font-semibold mb-4 text-blue-dark">How AirDrop Works</h3>
            <ol className="space-y-4 list-decimal pl-5">
              <li className="reveal reveal-delay-100">
                A user selects a file, photo, or document on their iPhone and taps the Share icon.
              </li>
              <li className="reveal reveal-delay-200">
                The user chooses AirDrop from the available sharing options.
              </li>
              <li className="reveal reveal-delay-300">
                The iPhone uses Bluetooth to discover nearby Apple devices with AirDrop enabled.
              </li>
              <li className="reveal reveal-delay-300">
                Potential recipients appear as icons on the sender's screen.
              </li>
              <li className="reveal reveal-delay-300">
                The recipient sees a notification with a preview and can accept or decline.
              </li>
              <li className="reveal reveal-delay-300">
                Upon acceptance, a direct Wi-Fi link is established between devices.
              </li>
              <li className="reveal reveal-delay-300">
                The file transfers and appears in the appropriate app on the recipient's device.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Introduction;`,

    NetworkGraph: `import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import NetworkAnalysis from './charts/NetworkAnalysis';
import SectionTitle from './charts/SectionTitle';

const NetworkGraph = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Network Structure Insights</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Analysis of key network features in the AirDrop cheating ecosystem, showing the distribution of different connection types.
          </p>
        </div>
        <NetworkAnalysis />
      </div>
    </div>
  );
};

export default NetworkGraph;`,

    CollaborationNetwork: `import { useAnimation } from '@/hooks/useAnimation';
import CollaborationNetworkGraph from './CollaborationNetworkGraph';
import SectionTitle from './charts/SectionTitle';

const CollaborationNetwork = () => {
  const { elementRef } = useAnimation({
    threshold: 0.1,
    staggerChildren: true,
    staggerDelay: 200
  });
  
  return (
    <div 
      ref={elementRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Collaboration Network Analysis</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Visualization of the relationships between participants in the AirDrop cheating ecosystem,
            showing how information and test materials flow between students.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-xl font-semibold mb-6 text-blue-dark">Collaboration Network Graph</h3>
          <div className="w-full">
            <CollaborationNetworkGraph />
          </div>
          <p className="text-sm mt-6 text-gray-dark">A network visualization depicting who 'sends' answers to whom, showing the flow of shared test materials through the AirDrop ecosystem. Nodes represent individual students, and edges represent the direction of information sharing.</p>
        </div>
        
        <div className="mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="Understanding the Network" 
            description="Key patterns and structures identified in the collaboration network"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl shadow-md border border-blue-light/20 mt-6">
            <ul className="space-y-4 list-disc pl-5">
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Central Nodes:</span> Students who distribute materials to multiple peers, acting as key hubs in the network.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Bridging Nodes:</span> Students connecting otherwise separate groups, facilitating information flow across different social circles.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Isolated Pairs:</span> One-to-one exchanges that operate independently of the larger network.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Dense Clusters:</span> Tightly connected groups of students regularly sharing materials among themselves.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CollaborationNetwork;`,

    TimeOfDay: `import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import TimeOfDayChart from './charts/TimeOfDayChart';
import SectionTitle from './charts/SectionTitle';

const TimeOfDay = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Time of Day Analysis</h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Examining when AirDrop cheating incidents are most likely to occur throughout the day, providing insights into student behavior patterns.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-blue-dark">Time of Day Distribution</h3>
          <div className="w-full max-w-xs sm:max-w-sm md:max-w-md mx-auto">
            <TimeOfDayChart />
          </div>
          <p className="text-xs sm:text-sm mt-4 sm:mt-6 text-gray-dark">The time distribution reveals when cheating incidents are most likely to occur—morning, afternoon, or evening—helping educators understand patterns in academic dishonesty.</p>
        </div>
        
        <div className="mt-8 sm:mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="Understanding Timing Patterns" 
            description="How time of day influences cheating behavior and academic integrity"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl shadow-md border border-blue-light/20 mt-4 sm:mt-6">
            <ul className="space-y-3 sm:space-y-4 list-disc pl-5 text-sm sm:text-base">
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Morning Prevalence:</span> Over half of all incidents occur in the morning, likely corresponding with early classes and exams.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Evening Activity:</span> Nearly 30% of incidents happen in the evening, suggesting preparation for next-day assessments or late study sessions.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Afternoon Lull:</span> The afternoon shows significantly fewer incidents, possibly due to fewer scheduled exams or different class structures.
              </li>
              <li className="text-gray-dark">
                <span className="font-semibold text-blue-dark">Temporal Patterns:</span> Understanding when cheating occurs can help educators implement targeted monitoring and prevention strategies during high-risk times.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOfDay;`,

    CheatsByBuilding: `import { useRef } from 'react';
import AnimatedCounter from '../AnimatedCounter';

interface CheatsByBuildingProps {
  data: Array<{
    location: string;
    count: number;
  }>;
}

const CheatsByBuilding = ({ data }: CheatsByBuildingProps) => {
  return (
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
      <h3 className="text-xl font-semibold mb-6 text-blue-dark">Frequency of Cheating by Building</h3>
      <div className="space-y-4">
        {data.map((item, index) => (
          <div key={item.location} className="reveal" style={{ transitionDelay: \`\${index * 100}ms\` }}>
            <div className="flex justify-between items-center mb-1">
              <span>{item.location}</span>
              <AnimatedCounter end={item.count} suffix=" incident(s)" />
            </div>
            <div className="w-full bg-gray-light h-2 rounded-full overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue to-blue-light h-full rounded-full transition-all duration-1000"
                style={{ 
                  width: "0%", 
                  transitionDelay: \`\${index * 100 + 500}ms\`,
                }}
                ref={(el) => {
                  if (el) {
                    setTimeout(() => {
                      el.style.width = \`\${(item.count / 6) * 100}%\`;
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

export default CheatsByBuilding;`,

    CheatingBySubject: `import { useState, useEffect } from 'react';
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
        {\`\${value} incidents (\${(percent * 100).toFixed(0)}%)\`}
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
    <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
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
                <Cell key={\`cell-\${index}\`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default CheatingBySubject;`,
  };
  
  return componentCodes[componentName] || 'Code not available for this component.';
};
