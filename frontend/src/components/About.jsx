import { CheckCircle, Award, Users, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, value: '50,000+', label: 'Happy Customers' },
  { icon: Award, value: '25+', label: 'Years Experience' },
  { icon: TrendingUp, value: '99%', label: 'Success Rate' },
  { icon: CheckCircle, value: '24/7', label: 'Support Available' },
];

const features = [
  'Licensed and insured movers',
  'Professional packing materials',
  'Real-time tracking',
  'Competitive pricing',
  'No hidden fees',
  'Damage-free guarantee',
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Why Choose SwiftMove?
            </h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              With over two decades of experience, we've perfected the art of moving. Our team of
              professional movers treats your belongings as if they were our own, ensuring a
              stress-free relocation experience every time.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-2 feature-item"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() =>
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }
              className="bg-blue-900 text-white px-8 py-4 rounded-full font-semibold hover:bg-blue-800 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Learn More
            </button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="stat-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="stat-card-inner">
                  <div className="bg-gradient-to-br from-blue-900 to-orange-600 rounded-2xl p-8 text-white text-center h-full flex flex-col justify-center shadow-xl">
                    <div className="mb-4 flex justify-center">
                      <stat.icon className="w-12 h-12" />
                    </div>
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-blue-100">{stat.label}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .feature-item {
          animation: fadeInLeft 0.6s ease-out both;
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .stat-card {
          perspective: 1000px;
          animation: popIn 0.6s ease-out both;
        }

        .stat-card-inner {
          transition: transform 0.6s;
          transform-style: preserve-3d;
        }

        .stat-card:hover .stat-card-inner {
          transform: rotateY(10deg) translateZ(20px);
        }

        @keyframes popIn {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </section>
  );
}
