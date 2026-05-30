import { Star, Users, Fuel, Settings2 } from 'lucide-react';

interface Car {
  name: string;
  class: string;
  price: number;
  seats: number;
  fuel: string;
  transmission: string;
  rating: number;
  image: string;
}

const cars: Car[] = [
  {
    name: 'Mercedes-Benz S-Class',
    class: 'Ultra Luxury Sedan',
    price: 320,
    seats: 4,
    fuel: 'Hybrid',
    transmission: 'Auto',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Range Rover Autobiography',
    class: 'Luxury SUV',
    price: 285,
    seats: 5,
    fuel: 'Diesel',
    transmission: 'Auto',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Porsche Panamera',
    class: 'Sport Sedan',
    price: 310,
    seats: 4,
    fuel: 'Petrol',
    transmission: 'Auto',
    rating: 4.9,
    image: 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'BMW 7 Series',
    class: 'Executive Sedan',
    price: 260,
    seats: 4,
    fuel: 'Hybrid',
    transmission: 'Auto',
    rating: 4.7,
    image: 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Bentley Bentayga',
    class: 'Ultra Luxury SUV',
    price: 580,
    seats: 5,
    fuel: 'Petrol',
    transmission: 'Auto',
    rating: 5.0,
    image: 'https://images.pexels.com/photos/1592384/pexels-photo-1592384.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    name: 'Tesla Model S Plaid',
    class: 'Electric Luxury',
    price: 230,
    seats: 5,
    fuel: 'Electric',
    transmission: 'Auto',
    rating: 4.8,
    image: 'https://images.pexels.com/photos/2127733/pexels-photo-2127733.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

function CarCard({ car }: { car: Car }) {
  return (
    <div className="bg-white rounded-2xl border border-hairline overflow-hidden shadow-card hover:shadow-card-hover hover:-translate-y-0.5 transition-all duration-300 group">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={car.image}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div>
            <h3 className="text-base font-semibold text-ink leading-snug">{car.name}</h3>
            <p className="text-sm text-muted mt-0.5">{car.class}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <span className="text-xl font-semibold text-ink">${car.price}</span>
            <span className="text-sm text-muted">/day</span>
          </div>
        </div>

        <div className="flex items-center gap-4 pt-3 border-t border-hairline text-sm text-muted">
          <span className="flex items-center gap-1.5">
            <Users size={13} />
            {car.seats}
          </span>
          <span className="flex items-center gap-1.5">
            <Fuel size={13} />
            {car.fuel}
          </span>
          <span className="flex items-center gap-1.5">
            <Settings2 size={13} />
            {car.transmission}
          </span>
          <span className="flex items-center gap-1 ml-auto text-sand font-medium">
            <Star size={13} className="fill-sand" />
            {car.rating}
          </span>
        </div>

        <a
          href="#contact"
          className="mt-4 block w-full text-center bg-warm border border-hairline rounded-xl py-2.5 text-sm font-medium text-ink hover:bg-hairline transition-colors"
        >
          Reserve
        </a>
      </div>
    </div>
  );
}

export default function CarRentals() {
  return (
    <section id="cars" className="section-py bg-warm">
      <div className="container-travel">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-sand mb-3">Our Fleet</p>
            <h2 className="text-heading text-ink">Luxury Car Rentals</h2>
            <p className="text-muted mt-3 max-w-md leading-relaxed">
              Hand-selected vehicles for every occasion — from business travel to weekend escapes.
            </p>
          </div>
          <a
            href="#contact"
            className="self-start md:self-auto inline-flex items-center gap-2 border border-hairline rounded-full px-5 py-2.5 text-sm font-medium text-ink hover:bg-white transition-colors"
          >
            View All Vehicles
          </a>
        </div>

        {/* Desktop grid */}
        <div className="hidden md:grid grid-cols-3 gap-6">
          {cars.map((car) => (
            <CarCard key={car.name} car={car} />
          ))}
        </div>

        {/* Mobile horizontal scroll */}
        <div className="md:hidden flex gap-4 overflow-x-auto scrollbar-hide pb-2 -mx-6 px-6">
          {cars.map((car) => (
            <div key={car.name} className="flex-shrink-0 w-72">
              <CarCard car={car} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
