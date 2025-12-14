import { Phone, Calendar, Package, Truck } from 'lucide-react';

const steps = [
  {
    icon: Phone,
    title: 'Get Quote',
    description: 'Contact us for a free, no-obligation quote tailored to your moving needs.',
  },
  {
    icon: Calendar,
    title: 'Schedule',
    description: 'Choose a convenient date and time that works best for your move.',
  },
  {
    icon: Package,
    title: 'We Pack',
    description: 'Our expert team carefully packs and prepares all your belongings.',
  },
  {
    icon: Truck,
    title: 'We Move',
    description: 'Safe transportation and delivery to your new location on time.',
  },
];

export default function Process() {
  return (
    <section id="process" className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(255,255,255,.1) 35px, rgba(255,255,255,.1) 70px)',
        }}></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">How It Works</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Simple and straightforward process from start to finish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="process-card"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="process-card-inner">
                <div className="relative">
                  <div className="bg-white rounded-2xl p-8 text-center shadow-2xl h-full flex flex-col items-center">
                    <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
                      <div className="bg-orange-600 rounded-full w-12 h-12 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        {index + 1}
                      </div>
                    </div>

                    <div className="mt-8 mb-6 process-icon-wrapper">
                      <div className="bg-blue-100 rounded-full p-4 inline-block">
                        <step.icon className="w-8 h-8 text-blue-900" />
                      </div>
                    </div>

                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .process-card {
          animation: fadeInUp 0.8s ease-out both;
        }

        .process-card-inner {
          perspective: 1000px;
          transform-style: preserve-3d;
          transition: transform 0.6s;
        }

        .process-card:hover .process-card-inner {
          transform: translateY(-10px) rotateX(5deg);
        }

        .process-icon-wrapper {
          transition: transform 0.6s ease;
        }

        .process-card:hover .process-icon-wrapper {
          transform: rotateY(360deg);
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(50px) rotateX(-20deg);
          }
          to {
            opacity: 1;
            transform: translateY(0) rotateX(0);
          }
        }
      `}</style>
    </section>
  );
}
