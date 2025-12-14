import { Home, Building2, Package, Truck, Shield, Clock } from 'lucide-react';

const services = [
  {
    icon: Home,
    title: 'Residential Moving',
    description: 'Safe and efficient home relocation services with careful handling of your belongings.',
  },
  {
    icon: Building2,
    title: 'Commercial Moving',
    description: 'Professional office and business moving solutions with minimal downtime.',
  },
  {
    icon: Package,
    title: 'Packing Services',
    description: 'Expert packing with high-quality materials to ensure your items arrive safely.',
  },
  {
    icon: Truck,
    title: 'Long Distance',
    description: 'Reliable interstate and long-distance moving services across the country.',
  },
  {
    icon: Shield,
    title: 'Secure Storage',
    description: 'Climate-controlled storage facilities for short-term and long-term needs.',
  },
  {
    icon: Clock,
    title: 'Same Day Service',
    description: 'Emergency and same-day moving services available for urgent relocations.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive moving and packing solutions tailored to your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="service-card-inner">
                <div className="service-card-front">
                  <div className="bg-white rounded-2xl p-8 shadow-lg h-full flex flex-col items-center text-center transition-all duration-300 group-hover:shadow-2xl">
                    <div className="bg-orange-100 rounded-full p-4 mb-6 group-hover:bg-orange-600 transition-colors duration-300">
                      <service.icon className="w-8 h-8 text-orange-600 group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .service-card {
          perspective: 1000px;
          animation: slideUp 0.6s ease-out both;
        }

        .service-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .service-card:hover .service-card-inner {
          transform: rotateY(5deg) rotateX(5deg) scale(1.05);
        }

        .service-card-front {
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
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
