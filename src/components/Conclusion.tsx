
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import TextSection from './conclusion/TextSection';
import WordCloudSection from './conclusion/WordCloudSection';
import ResearchQuestions from './conclusion/ResearchQuestions';
import { 
  introWordsData, 
  ironyWordsData, 
  dynamicWordsData,
  researchQuestionsData 
} from '@/data/conclusionWordCloudData';

const Conclusion = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-20 px-6 md:px-12 bg-gradient-to-b from-blue-light/40 via-blue-light/20 to-white"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Conclusion</h2>
          </div>
        </div>
        
        <div className="space-y-8">
          <TextSection>
            <p className="leading-relaxed text-gray-dark mb-6">
              I am deeply moved by how these accounts of the undercommons reveal student ingenuity in action. 
              Far beyond simple "cheating," these first-generation learners are actively reclaiming digital 
              tools like AirDrop, GitHub repositories, and Discord channels to navigate a higher education 
              landscape that has never genuinely accounted for their lived experiences or structural needs.
            </p>
            <p className="leading-relaxed text-gray-dark">
              The ways these students connect broadcasting solutions to peers or exchanging partial outlines 
              to strengthen one another's work speaks to a profound truth: these are not isolated incidents but 
              vibrant, fugitive networks built on short range connectivity, deliberately structured to evade 
              formal surveillance and control. Like many marginalized groups throughout history, these students 
              have created pathways to knowledge that the institution never intended.
            </p>
          </TextSection>
          
          <WordCloudSection 
            words={introWordsData} 
            height={220} 
            delayClass="reveal-delay-100"
          />
          
          <TextSection delayClass="reveal-delay-100">
            <p className="leading-relaxed text-gray-dark mb-6">
              We must confront this irony: as the job market increasingly values digital collaboration and 
              real-time knowledge-sharing, the very skills these students cultivate through AirDrop networks 
              and late-night Discord threads are precisely what employers seek. Yet these same practices are 
              criminalized within academic spaces that police knowledge rather than liberate it—spaces that 
              claim to prepare students for professional futures while punishing the very skills those futures demand.
            </p>
            <p className="leading-relaxed text-gray-dark">
              This contradiction exposes deep structural inequities in how learning and merit are evaluated, 
              with academic "success" built upon assumptions about access and support that many simply do not have. 
              Like many scholars who have walked this path before us, I firmly believe we must challenge 
              these institutional narratives and center the populations most affected by systemic barriers 
              in reimagining how knowledge should flow.
            </p>
          </TextSection>
          
          <WordCloudSection 
            words={ironyWordsData} 
            height={220} 
            delayClass="reveal-delay-100"
          />
          
          <TextSection delayClass="reveal-delay-200">
            <p className="leading-relaxed text-gray-dark mb-6">
              The cyclical dynamic—where the undercommons discovers new tools only to see them institutionalized—reveals 
              a fundamental tension between grassroots innovation and systematic absorption. When universities capture 
              these airdrop-like efforts within official platforms, they transform what once served as liberation 
              technology into just another channel under administrative surveillance—a pattern that should concern 
              all who value genuine educational freedom.
            </p>
            <p className="leading-relaxed text-gray-dark">
              I remain convinced that what drives these "scattered, decentralized" networks is something profound: 
              a collective quest for survival in systems historically designed to marginalize. As digital 
              collaboration continues expanding beyond campus boundaries, this struggle between subversion 
              and co-optation will persist. Most crucial of all is ensuring that those most affected by these 
              systems of control become the leaders in reimagining how knowledge might flow freely—reaching all 
              who want and need to access it, regardless of institutional boundaries or academic gatekeeping.
            </p>
          </TextSection>
          
          <WordCloudSection 
            words={dynamicWordsData} 
            height={220} 
            delayClass="reveal-delay-200"
          />
          
          <TextSection delayClass="reveal-delay-300">
            <ResearchQuestions />
          </TextSection>
          
          <WordCloudSection 
            words={researchQuestionsData} 
            height={300} 
            delayClass="reveal-delay-300"
            className="mt-12"
          />
        </div>
      </div>
    </div>
  );
};

export default Conclusion;
