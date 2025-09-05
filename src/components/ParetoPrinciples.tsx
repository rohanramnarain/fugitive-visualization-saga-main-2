
import { useRevealAnimation } from '@/hooks/useRevealAnimation';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const ParetoPrinciples = () => {
  const { sectionRef } = useRevealAnimation();
  
  return (
    <div 
      ref={sectionRef}
      className="py-16 px-6 md:px-12 bg-gradient-to-b from-white to-blue-light/40"
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="reveal">
            <h2 className="text-2xl md:text-3xl font-semibold mb-4 section-heading-center bg-gradient-to-r from-blue-dark to-blue bg-clip-text text-transparent">Pareto-Like Patterns in AirDrop Cheating</h2>
          </div>
          <p className="text-gray-dark max-w-2xl mx-auto reveal reveal-delay-100">
            While our data doesn't show perfect 80/20 Pareto distributions, we identified several approximate Pareto-like patterns where a smaller proportion of factors contribute to a larger proportion of outcomes.
          </p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 reveal reveal-delay-200">
          <Card className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 shadow-md border border-blue-light/20">
            <CardHeader>
              <CardTitle className="text-blue-dark">Participant Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-dark">
                Approximately 24% of participants (the "highly active" ones) account for around 41% of sharing activity in the network.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 shadow-md border border-blue-light/20">
            <CardHeader>
              <CardTitle className="text-blue-dark">Subject Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-dark">
                Mathematics and Computer Science (20% of all subjects) account for approximately 44% of identified cheating incidents.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 shadow-md border border-blue-light/20">
            <CardHeader>
              <CardTitle className="text-blue-dark">Location Concentration</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-dark">
                Two out of five buildings (40% of locations) – Music Hall and Engineering Hall – account for 59% of recorded cheating incidents.
              </p>
            </CardContent>
          </Card>
          
          <Card className="glass bg-gradient-to-br from-white/90 via-white/80 to-blue-light/20 shadow-md border border-blue-light/20">
            <CardHeader>
              <CardTitle className="text-blue-dark">Transmission Patterns</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-dark">
                One-way transmissions (59% of total) suggest that a smaller group of "providers" are supplying materials to a larger group of recipients.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default ParetoPrinciples;
