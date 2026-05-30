import {
    Compass,
    Car,
    Hotel,
    PlaneLanding,
    Package,
    Headphones,
  } from 'lucide-react';
  
  const services = [
    {
      icon: Compass,
      title: 'Private Tours',
      description: 'Fully guided experiences crafted around your interests and pace.',
    },
    {
      icon: Car,
      title: 'Chauffeur Service',
      description: 'Professional drivers in premium vehicles, available around the clock.',
    },
    {
      icon: Hotel,
      title: 'Luxury Hotels',
      description: "Exclusive rates at the world's finest five-star properties.",
    },
    {
      icon: PlaneLanding,
      title: 'Airport Transfers',
      description: 'Seamless meet-and-greet arrivals with flight-tracking.',
    },
    {
      icon: Package,
      title: 'Custom Packages',
      description: 'Bespoke multi-day itineraries tailored to every detail.',
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'A dedicated concierge team, always one call away.',
    },
  ];
  
  export default function Services() {
    return (
      <section id="services" className="section-py bg-white">
        <div className="container-travel">
          <div className="text-center mb-14">
            <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">What We Offer</p>
            <h2 className="text-heading text-ink">End-to-End Travel Services</h2>
            <p className="text-muted mt-4 max-w-lg mx-auto leading-relaxed">
              Everything you need for a flawless journey — from the moment you book to the moment you return.
            </p>
          </div>
  
          <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <div
                  key={service.title}
                  className="group p-6 rounded-2xl border border-hairline bg-warm hover:bg-white hover:shadow-card transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-ink/5 flex items-center justify-center mb-4 group-hover:bg-sand/10 transition-colors">
                    <Icon size={18} className="text-sand" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-semibold text-ink mb-1.5">{service.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }
  