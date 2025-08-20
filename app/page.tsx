import Image from "next/image";
import Lanyard from "./components/Lanyard/Lanyard"
import RotatingText from "./components/RotatingText/RotatingText";
import TextType from "./components/TextType/TextType";
import BlurText from "./components/BlurText/BlurText";
import Particles from './components/Particles/Particles';
import LightRays from "./components/LightRays/LightRays";
import ScrollFloat from "./components/ScrollFloat/ScrollFloat";

export default function Home() {
  return (
    
    <div className="min-h-screen overflow-x-hidden bg-[#0F172A]">
    <div className="absolute top-0 right-0 left-0 bottom-0 w-full h-full">
              <LightRays
    
/>


</div>
      <div className="absolute top-0 right-0 left-0 bottom-0 w-full h-full">
        <Particles
          particleColors={['#ffffff', '#ffffff']}
          particleCount={200}
          particleSpread={10}
          speed={0.1}
          particleBaseSize={100}
          moveParticlesOnHover={true}
          alphaParticles={false}
          disableRotation={false}
        />


      </div>
     
    
      

      {/* Main Content */}
      <div className="container mx-auto h-screen">
        <div className="grid grid-cols-12 items-center h-full">
          
          

          {/* Left Side */}
          <div className="col-span-6">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl text-white font-bold">I'm Ready For</h1>
                <RotatingText
                  texts={['Development', 'Hacking', 'Networking']}
                  mainClassName="px-2 bg-[#3B38A0] text-black py-1 rounded-lg text-2xl font-bold inline-flex"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-1"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2000}
                />
              </div>

              <TextType 
                text={["I'm Revand Shaolin S."]}
                className="text-6xl text-white font-semibold"
                typingSpeed={75}
                pauseDuration={1400}
                showCursor={false}
              />
              <TextType 
                text={["Tech Polymath"]}
                className="text-5xl font-semibold text-[#3B38A0]"
                typingSpeed={800}
                pauseDuration={1800}
                showCursor={true}
              />

              

              <BlurText
                text="Saya seorang Full Stack Developer pemula yang juga mendalami cyber security dan networking. Berlatih lebih dari sebulan dalam membangun aplikasi web serta mempelajari dasar-dasar ethical hacking dan keamanan jaringan, dengan fokus mengembangkan keterampilan teknis secara menyeluruh."
                delay={400}
                animateBy="words"
                direction="top"
                className="text-xl mb-8 text-gray-300 max-w-lg"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="col-span-6 flex justify-center">
            <Lanyard position={[0, 0, 12]} gravity={[0, -40, 0]} />
          </div>

        </div>
        <div className="container mx-auto">
          <scrollFloat/>
        </div>
      </div>
    </div>
  );
}
