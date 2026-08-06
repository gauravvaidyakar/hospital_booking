import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight, FaBed, FaBuilding, FaLocationDot, FaMagnifyingGlass, FaPhone, FaStar, FaTruckMedical, FaXmark } from 'react-icons/fa6';
import hospitals from '../../data/hospitals';

const Hospitals = () => {
  const [query, setQuery] = useState('');
  const [city, setCity] = useState('All cities');
  const [specialty, setSpecialty] = useState('All specialties');
  const [selectedHospital, setSelectedHospital] = useState(null);

  const cities = useMemo(() => [...new Set(hospitals.map((hospital) => hospital.city))].sort(), []);
  const specialties = useMemo(
    () => [...new Set(hospitals.flatMap((hospital) => hospital.departments))].sort(),
    []
  );

  const filteredHospitals = useMemo(() => {
    const term = query.trim().toLowerCase();
    return hospitals.filter((hospital) => (
      (!term || [hospital.name, hospital.city, hospital.state, ...hospital.departments]
        .some((value) => value.toLowerCase().includes(term))) &&
      (city === 'All cities' || hospital.city === city) &&
      (specialty === 'All specialties' || hospital.departments.includes(specialty))
    ));
  }, [city, query, specialty]);

  const resetFilters = () => {
    setQuery('');
    setCity('All cities');
    setSpecialty('All specialties');
  };

  return (
    <main className="min-h-screen bg-gray-50 pt-20 dark:bg-dark-900">
      <section className="bg-gradient-to-br from-primary-700 via-primary-600 to-cyan-500 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-medium ring-1 ring-white/20">
              <FaBuilding /> Verified healthcare partners
            </span>
            <h1 className="font-display text-4xl font-bold leading-tight sm:text-5xl">Find the right hospital, closer to home.</h1>
            <p className="mt-5 text-lg text-primary-50">Compare trusted hospitals, check key facilities, and choose care with confidence.</p>
          </div>
          <div className="mt-9 grid gap-3 rounded-2xl bg-white p-3 shadow-2xl sm:grid-cols-[1.5fr_1fr_1fr_auto]">
            <label className="flex items-center gap-3 rounded-xl px-3 text-gray-500 ring-1 ring-gray-200 focus-within:ring-primary-500">
              <FaMagnifyingGlass className="text-primary-500" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 w-full bg-transparent text-sm text-gray-900 outline-none" placeholder="Hospital, city, or specialty" />
            </label>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="h-12 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-500">
              <option>All cities</option>
              {cities.map((item) => <option key={item}>{item}</option>)}
            </select>
            <select value={specialty} onChange={(event) => setSpecialty(event.target.value)} className="h-12 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-500">
              <option>All specialties</option>
              {specialties.map((item) => <option key={item}>{item}</option>)}
            </select>
            <button onClick={resetFilters} className="h-12 rounded-xl bg-primary-600 px-5 text-sm font-semibold text-white transition hover:bg-primary-700">Reset</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Care directory</p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{filteredHospitals.length} hospitals found</h2>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 dark:bg-red-500/10 dark:text-red-300"><FaTruckMedical /> Emergency support available</div>
        </div>

        {filteredHospitals.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredHospitals.map((hospital) => (
              <article key={hospital.id} className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-dark-800 dark:ring-dark-700">
                <img src={hospital.image} alt="" className="h-44 w-full object-cover" />
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div><h3 className="text-lg font-bold text-gray-900 dark:text-white">{hospital.name}</h3><p className="mt-1 flex items-center gap-1 text-sm text-gray-500 dark:text-dark-400"><FaLocationDot className="text-primary-500" /> {hospital.city}, {hospital.state}</p></div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-700"><FaStar /> {hospital.rating}</span>
                  </div>
                  <div className="mt-4 flex gap-2 text-sm"><span className="rounded-lg bg-primary-50 px-2.5 py-1 text-primary-700 dark:bg-primary-500/10 dark:text-primary-300"><FaBed className="mr-1 inline" /> {hospital.icuBeds.available} ICU beds</span><span className="rounded-lg bg-gray-100 px-2.5 py-1 text-gray-600 dark:bg-dark-700 dark:text-dark-300">{hospital.departments.length} specialties</span></div>
                  <p className="mt-4 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-dark-400">{hospital.about}</p>
                  <button onClick={() => setSelectedHospital(hospital)} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-600 hover:text-primary-700">View hospital details <FaArrowRight /></button>
                </div>
              </article>
            ))}
          </div>
        ) : <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm dark:bg-dark-800"><h3 className="text-xl font-bold text-gray-900 dark:text-white">No hospitals match these filters</h3><p className="mt-2 text-gray-500">Try another city or specialty.</p><button onClick={resetFilters} className="mt-5 font-semibold text-primary-600">Clear filters</button></div>}
      </section>

      {selectedHospital && <HospitalDialog hospital={selectedHospital} onClose={() => setSelectedHospital(null)} />}
    </main>
  );
};

const HospitalDialog = ({ hospital, onClose }) => (
  <div className="fixed inset-0 z-[60] flex items-end bg-gray-950/60 p-4 sm:items-center sm:justify-center" role="dialog" aria-modal="true" aria-label={`${hospital.name} details`}>
    <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-dark-800">
      <div className="relative h-48"><img src={hospital.image} alt="" className="h-full w-full object-cover" /><button onClick={onClose} className="absolute right-4 top-4 rounded-full bg-white p-2 text-gray-700 shadow"><FaXmark /></button></div>
      <div className="p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-2xl font-bold text-gray-900 dark:text-white">{hospital.name}</h2><p className="mt-1 text-gray-500">{hospital.address}, {hospital.city}</p></div><span className="rounded-lg bg-amber-50 px-3 py-2 font-bold text-amber-700"><FaStar className="mr-1 inline" /> {hospital.rating} ({hospital.reviewsCount.toLocaleString()})</span></div><p className="mt-5 leading-7 text-gray-600 dark:text-dark-300">{hospital.about}</p><div className="mt-6 grid gap-3 sm:grid-cols-2"><Info label="Emergency" value={hospital.emergencyAvailable ? '24/7 available' : 'Not available'} /><Info label="Blood bank" value={hospital.bloodBankAvailable ? 'Available' : 'Unavailable'} /><Info label="General beds" value={`${hospital.bedsAvailable.general} available`} /><Info label="Phone" value={hospital.phone} /></div><div className="mt-6"><h3 className="font-bold text-gray-900 dark:text-white">Specialties</h3><div className="mt-3 flex flex-wrap gap-2">{hospital.departments.map((department) => <span key={department} className="rounded-full bg-primary-50 px-3 py-1 text-sm text-primary-700 dark:bg-primary-500/10 dark:text-primary-300">{department}</span>)}</div></div><div className="mt-7 flex flex-wrap gap-3"><a href={`tel:${hospital.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-xl border border-primary-200 px-4 py-3 font-semibold text-primary-700"><FaPhone /> Call hospital</a><Link to="/register" className="rounded-xl bg-primary-600 px-4 py-3 font-semibold text-white">Book an appointment</Link></div></div>
    </div>
  </div>
);

const Info = ({ label, value }) => <div className="rounded-xl bg-gray-50 p-3 dark:bg-dark-700"><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p><p className="mt-1 font-medium text-gray-900 dark:text-white">{value}</p></div>;

export default Hospitals;
