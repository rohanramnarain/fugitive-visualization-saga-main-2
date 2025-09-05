
import ScrollProgress from '@/components/ScrollProgress';
import Hero from '@/components/Hero';
import Introduction from '@/components/Introduction';
import KeyFindings from '@/components/KeyFindings';
import NetworkGraph from '@/components/NetworkGraph';
import CollaborationNetwork from '@/components/CollaborationNetwork';
import TransmissionType from '@/components/TransmissionType';
import TimeOfDay from '@/components/TimeOfDay';
import RecipientsCount from '@/components/RecipientsCount';
import CheatingTechniques from '@/components/CheatingTechniques';
import NetworkParticipantsAnalysis from '@/components/NetworkParticipantsAnalysis';
import ParetoPrinciples from '@/components/ParetoPrinciples';
import Conclusion from '@/components/Conclusion';

const Index = () => {
  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <ScrollProgress />
      
      <main>
        <Hero />
        <Introduction />
        <KeyFindings />
        <CollaborationNetwork />
        <TransmissionType />
        <TimeOfDay />
        <RecipientsCount />
        <CheatingTechniques />
        <NetworkParticipantsAnalysis />
        <NetworkGraph />
        <ParetoPrinciples />
        <Conclusion />
      </main>
      
      <footer className="py-10 px-6 md:px-12 bg-gradient-to-b from-white to-blue-light/10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold text-gray-dark">
                  <span className="bg-gradient-to-r from-blue-dark via-blue to-blue-light bg-clip-text text-transparent">
                    AirDrop Cheating
                  </span>
                </h3>
                <p className="text-sm text-gray-dark mt-1">
                  A research visualization on fugitive networks
                </p>
              </div>
              
              <div className="mt-6 md:mt-0">
                <a 
                  href="mailto:rramnarain@gradcenter.cuny.edu" 
                  className="text-sm text-blue hover:text-blue-dark transition-colors duration-300"
                >
                  Contact Researcher
                </a>
              </div>
            </div>
            
            <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-light/30 to-transparent"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-xs text-gray opacity-80 mb-6 md:mb-0">
                {new Date().getFullYear()} All rights reserved
              </p>
              
              <div className="text-xs text-gray text-center md:text-right">
                <p>Final Project by Rohan Ramnarain</p>
                <p className="mt-1">rramnarain@gradcenter.cuny.edu</p>
                <p className="mt-1">DATA 74000: Data, Culture, and Society</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
