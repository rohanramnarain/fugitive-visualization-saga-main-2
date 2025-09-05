
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import FileTypesTransmittedChart from './charts/FileTypesTransmittedChart';
import SectionTitle from './charts/SectionTitle';

const FileTypesTransmitted = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-12 bg-gradient-to-b from-blue-light/30 via-blue-light/10 to-white"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <div className="reveal">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-3 sm:mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Types of Files Transmitted</h2>
          </div>
          <p className="text-sm sm:text-base text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            Analysis of the different file formats exchanged through AirDrop, revealing patterns in academic content sharing.
          </p>
        </div>
        
        <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl reveal shadow-md border border-blue-light/20">
          <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6 text-blue-dark">File Type Distribution</h3>
          <div className="w-full h-[240px] sm:h-[280px]">
            <FileTypesTransmittedChart />
          </div>
          <p className="text-xs sm:text-sm mt-4 sm:mt-6 text-gray-dark">Distribution of file types transmitted through AirDrop between students, showing the prevalence of different document formats used in academic dishonesty.</p>
        </div>
        
        <div className="mt-8 sm:mt-10 md:mt-12 reveal reveal-delay-200">
          <SectionTitle 
            title="File Type Implications" 
            description="What the distribution of file types reveals about cheating patterns"
          />
          <div className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 p-4 sm:p-6 md:p-8 rounded-2xl shadow-md border border-blue-light/20 mt-4 sm:mt-6">
            <ul className="space-y-2 sm:space-y-4 list-disc pl-5">
              <li className="text-sm sm:text-base text-gray-dark">
                <span className="font-semibold text-blue-dark">PDFs Dominate:</span> The high frequency of PDF files suggests students are sharing completed assignments or exam solutions in a format that preserves formatting.
              </li>
              <li className="text-sm sm:text-base text-gray-dark">
                <span className="font-semibold text-blue-dark">Word Documents:</span> The second most common type, indicating sharing of editable documents that recipients can modify before submission.
              </li>
              <li className="text-sm sm:text-base text-gray-dark">
                <span className="font-semibold text-blue-dark">Images:</span> Photos of handwritten work or screenshots of online solutions, providing quick sharing of visual information.
              </li>
              <li className="text-sm sm:text-base text-gray-dark">
                <span className="font-semibold text-blue-dark">Prevention Strategies:</span> Instructors can develop file type-specific countermeasures, such as requiring handwritten work for assignments frequently shared as PDFs or implementing plagiarism detection for Word documents.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FileTypesTransmitted;
