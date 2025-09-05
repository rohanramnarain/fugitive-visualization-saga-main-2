import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import TimeOfDayChart from './charts/TimeOfDayChart';
import SectionTitle from './charts/SectionTitle';

const TimeOfDay = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto relative">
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
            <p className="text-sm sm:text-base text-gray-dark">
              Over half of all cheating incidents occur in the morning, which likely corresponds with early classes and exams. Nearly 30% of incidents take place in the evening, suggesting students may be preparing for assessments or engaging in late study sessions. Significantly fewer incidents are reported in the afternoon, possibly due to different class structures or fewer scheduled exams at that time. Understanding when cheating is most likely to occur can help educators implement more targeted monitoring and prevention strategies during these high-risk periods.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimeOfDay;
