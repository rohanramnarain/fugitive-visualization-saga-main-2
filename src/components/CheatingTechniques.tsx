import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import CheatingTechniquesChart from './charts/CheatingTechniquesChart';
import SectionTitle from './charts/SectionTitle';

const CheatingTechniques = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <section 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">
              Cheating Techniques Analysis
            </h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Breakdown of the most common methods used by students to share exam answers and solutions via AirDrop.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 mb-8 sm:mb-12 md:mb-16">
          <div className="glass p-4 sm:p-6 md:p-8 rounded-2xl reveal reveal-delay-200 shadow-md border border-blue-light/20">
            <SectionTitle 
              title="Most Common Cheating Methods" 
              description="Students employ various techniques to share answers, with partial answers being the most prevalent method, accounting for 29% of all detected cheating incidents."
            />
            <div className="h-[340px] sm:h-[360px] mt-4">
              <CheatingTechniquesChart />
            </div>
          </div>
          
          <div className="glass p-4 sm:p-6 md:p-8 rounded-2xl reveal reveal-delay-300 shadow-md border border-blue-light/20">
            <SectionTitle 
              title="Key Insights on Techniques" 
              description="The dominance of partial answer sharing suggests students are attempting to maintain plausible deniability while still providing enough information for others to solve problems."
            />
            <div className="space-y-3 sm:space-y-4 mt-4 sm:mt-8">
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">Partial Solutions (29%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">Often includes key formulas, starting points, or selected parts of answers to avoid complete copying.</p>
              </div>
              
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">Essay Outlines (24%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">Structured outlines with main points, thesis statements, and evidence suggestions for essay questions.</p>
              </div>
              
              <div className="p-3 sm:p-4 bg-white/50 rounded-lg border border-blue-light/10">
                <h4 className="font-medium text-blue-dark mb-1 sm:mb-2">Code & Full Solutions (35%)</h4>
                <p className="text-xs sm:text-sm text-gray-dark">Combined, these direct answer methods represent the largest portion of academic dishonesty cases.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CheatingTechniques;
