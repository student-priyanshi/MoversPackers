import { ArrowRight, Package } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-blue-900 via-blue-800 to-orange-600"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="floating-boxes">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="floating-box"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${15 + Math.random() * 10}s`,
              }}
            >
              <Package className="w-8 h-8 text-white opacity-20" />
            </div>
          ))}
        </div>
      </div>

      <div className="container mx-auto px-4 z-10">
        <div className="text-center">
          <div className="mb-8 inline-block">
            <div className="cube-container">
              <div className="cube">
                <div className="cube-face front">
                  <Package className="w-16 h-16 text-white" />
                </div>
                <div className="cube-face back">
                  <Package className="w-16 h-16 text-white" />
                </div>
                <div className="cube-face right">
                  <Package className="w-16 h-16 text-white" />
                </div>
                <div className="cube-face left">
                  <Package className="w-16 h-16 text-white" />
                </div>
                <div className="cube-face top">
                  <Package className="w-16 h-16 text-white" />
                </div>
                <div className="cube-face bottom">
                  <Package className="w-16 h-16 text-white" />
                </div>
              </div>
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 animate-fade-in">
            Moving Made Simple
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-8 max-w-3xl mx-auto animate-fade-in-delay">
            Professional Moving & Packing Services for Your Home and Business
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-delay-2">
            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="group bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2 shadow-2xl"
            >
              <span>Get Free Quote</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() =>
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-white text-blue-900 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-all duration-300 transform hover:scale-105 shadow-2xl"
            >
              Our Services
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .floating-boxes {
          position: absolute;
          width: 100%;
          height: 100%;
        }

        .floating-box {
          position: absolute;
          animation: float-up linear infinite;
        }

        @keyframes float-up {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.3;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
          }
        }

        .cube-container {
          perspective: 1000px;
          display: inline-block;
        }

        .cube {
          width: 100px;
          height: 100px;
          position: relative;
          transform-style: preserve-3d;
          animation: rotateCube 10s infinite linear;
        }

        .cube-face {
          position: absolute;
          width: 100px;
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 2px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
        }

        .front { transform: translateZ(50px); }
        .back { transform: rotateY(180deg) translateZ(50px); }
        .right { transform: rotateY(90deg) translateZ(50px); }
        .left { transform: rotateY(-90deg) translateZ(50px); }
        .top { transform: rotateX(90deg) translateZ(50px); }
        .bottom { transform: rotateX(-90deg) translateZ(50px); }

        @keyframes rotateCube {
          from { transform: rotateX(0deg) rotateY(0deg); }
          to { transform: rotateX(360deg) rotateY(360deg); }
        }

        .animate-fade-in {
          animation: fadeIn 1s ease-out;
        }

        .animate-fade-in-delay {
          animation: fadeIn 1s ease-out 0.3s both;
        }

        .animate-fade-in-delay-2 {
          animation: fadeIn 1s ease-out 0.6s both;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
