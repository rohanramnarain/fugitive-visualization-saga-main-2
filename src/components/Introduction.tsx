
import { useAnimation } from '@/hooks/useAnimation';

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
      <div className="max-w-4xl mx-auto relative">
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

export default Introduction;
