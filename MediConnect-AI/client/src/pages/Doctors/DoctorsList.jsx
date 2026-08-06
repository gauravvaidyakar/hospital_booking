import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaCalendarCheck, FaLocationDot, FaMagnifyingGlass, FaStar, FaVideo,
  FaXmark,
} from 'react-icons/fa6';
import doctors, { cities, specializations } from '../../data/doctors';

const DoctorsList = () => {
  const [query, setQuery] = useState('');
  const [specialty, setSpecialty] = useState('All specialties');
  const [city, setCity] = useState('All cities');
  const [availability, setAvailability] = useState('All doctors');
  const [sortBy, setSortBy] = useState('rating');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const filteredDoctors = useMemo(() => {
    const term = query.trim().toLowerCase();
    return doctors.filter((doctor) => (
      (!term || [doctor.name, doctor.specialization, doctor.hospital, doctor.city]
        .some((value) => value.toLowerCase().includes(term))) &&
      (specialty === 'All specialties' || doctor.specialization === specialty) &&
      (city === 'All cities' || doctor.city === city) &&
      (availability === 'All doctors' || (availability === 'Available today' && doctor.isAvailable) || (availability === 'Online consultation' && doctor.isOnline))
    )).sort((a, b) => {
      if (sortBy === 'experience') return b.experience - a.experience;
      if (sortBy === 'fee-low') return a.consultationFee - b.consultationFee;
      if (sortBy === 'fee-high') return b.consultationFee - a.consultationFee;
      return b.rating - a.rating;
    });
  }, [availability, city, query, sortBy, specialty]);

  const resetFilters = () => {
    setQuery(''); setSpecialty('All specialties'); setCity('All cities');
    setAvailability('All doctors'); setSortBy('rating');
  };

  return (
    <main className="min-h-screen bg-gray-50 pt-20 dark:bg-dark-900">
      <section className="bg-gradient-to-br from-primary-800 via-primary-600 to-cyan-500 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-sm font-medium ring-1 ring-white/20">Trusted specialists, tailored care</span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Find the right doctor for you.</h1>
            <p className="mt-4 text-lg text-primary-50">Explore {doctors.length}+ verified doctors, compare their expertise, and book care with confidence.</p>
          </div>
          <div className="mt-9 grid gap-3 rounded-2xl bg-white p-3 shadow-2xl md:grid-cols-[1.6fr_1fr_1fr_auto]">
            <label className="flex items-center gap-3 rounded-xl px-3 text-gray-500 ring-1 ring-gray-200 focus-within:ring-primary-500">
              <FaMagnifyingGlass className="text-primary-500" />
              <input value={query} onChange={(event) => setQuery(event.target.value)} className="h-12 w-full bg-transparent text-sm text-gray-900 outline-none" placeholder="Doctor, specialty, hospital, or city" />
            </label>
            <select value={specialty} onChange={(event) => setSpecialty(event.target.value)} className="h-12 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-500"><option>All specialties</option>{specializations.map((item) => <option key={item}>{item}</option>)}</select>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="h-12 rounded-xl border border-gray-200 px-3 text-sm text-gray-700 outline-none focus:border-primary-500"><option>All cities</option>{cities.map((item) => <option key={item}>{item}</option>)}</select>
            <button onClick={resetFilters} className="h-12 rounded-xl bg-primary-600 px-5 text-sm font-semibold text-white transition hover:bg-primary-700">Reset</button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div><p className="text-sm font-semibold uppercase tracking-wider text-primary-600">Doctor directory</p><h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{filteredDoctors.length} doctors found</h2></div>
          <div className="flex flex-wrap gap-2">
            {['All doctors', 'Available today', 'Online consultation'].map((item) => <button key={item} onClick={() => setAvailability(item)} className={`rounded-full px-4 py-2 text-sm font-semibold transition ${availability === item ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/20' : 'bg-white text-gray-600 ring-1 ring-gray-200 hover:text-primary-600 dark:bg-dark-800 dark:text-dark-300 dark:ring-dark-700'}`}>{item}</button>)}
            <select aria-label="Sort doctors" value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-600 outline-none focus:border-primary-500 dark:border-dark-700 dark:bg-dark-800 dark:text-dark-300"><option value="rating">Top rated</option><option value="experience">Most experienced</option><option value="fee-low">Fee: low to high</option><option value="fee-high">Fee: high to low</option></select>
          </div>
        </div>

        {filteredDoctors.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{filteredDoctors.map((doctor) => <DoctorCard key={doctor.id} doctor={doctor} onView={() => setSelectedDoctor(doctor)} />)}</div> : <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm dark:bg-dark-800"><h3 className="text-xl font-bold text-gray-900 dark:text-white">No doctors match these filters</h3><p className="mt-2 text-gray-500">Try a different search or clear your filters.</p><button onClick={resetFilters} className="mt-5 font-semibold text-primary-600">Clear filters</button></div>}
      </section>
      {selectedDoctor && <DoctorDialog doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />}
    </main>
  );
};

const DoctorCard = ({ doctor, onView }) => <article className="overflow-hidden rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:-translate-y-1 hover:shadow-xl dark:bg-dark-800 dark:ring-dark-700">
  <div className="flex items-start gap-4"><div className="relative shrink-0"><img src={doctor.photo} alt={doctor.name} className="h-20 w-20 rounded-2xl object-cover" /><span className={`absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-white ${doctor.isOnline ? 'bg-emerald-500' : 'bg-gray-300'}`} /></div><div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><div><h3 className="truncate text-lg font-bold text-gray-900 dark:text-white">{doctor.name}</h3><p className="mt-1 text-sm font-medium text-primary-600">{doctor.specialization}</p></div><span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-amber-50 px-2 py-1 text-sm font-bold text-amber-700"><FaStar /> {doctor.rating}</span></div><p className="mt-1 truncate text-sm text-gray-500 dark:text-dark-400">{doctor.qualification}</p></div></div>
  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-gray-100 py-4 text-sm dark:border-dark-700"><p className="text-gray-600 dark:text-dark-300"><strong className="block text-gray-900 dark:text-white">{doctor.experience} years</strong> experience</p><p className="text-gray-600 dark:text-dark-300"><strong className="block text-gray-900 dark:text-white">₹{doctor.consultationFee.toLocaleString()}</strong> consultation fee</p></div>
  <p className="mt-4 flex items-center gap-2 text-sm text-gray-500 dark:text-dark-400"><FaLocationDot className="text-primary-500" /> {doctor.hospital}, {doctor.city}</p>
  <div className="mt-5 flex items-center gap-3"><button onClick={onView} className="flex-1 rounded-xl border border-primary-200 px-3 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50 dark:border-primary-500/30 dark:text-primary-300">View profile</button><Link to="/register" className="flex-1 rounded-xl bg-primary-600 px-3 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-primary-700">Book now</Link></div>
</article>;

const DoctorDialog = ({ doctor, onClose }) => <div className="fixed inset-0 z-[60] flex items-end bg-gray-950/60 p-4 sm:items-center sm:justify-center" role="dialog" aria-modal="true" aria-label={`${doctor.name} profile`}>
  <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-2xl dark:bg-dark-800"><div className="relative bg-gradient-to-r from-primary-700 to-cyan-500 px-6 pb-7 pt-6 text-white"><button onClick={onClose} aria-label="Close profile" className="absolute right-4 top-4 rounded-full bg-white/15 p-2 transition hover:bg-white/25"><FaXmark /></button><div className="flex items-end gap-4"><img src={doctor.photo} alt={doctor.name} className="h-24 w-24 rounded-2xl border-4 border-white/40 object-cover" /><div><h2 className="text-2xl font-bold">{doctor.name}</h2><p className="mt-1 text-primary-100">{doctor.specialization} · {doctor.experience} years experience</p></div></div></div><div className="p-6"><div className="flex flex-wrap gap-2">{doctor.isAvailable && <span className="rounded-full bg-emerald-50 px-3 py-1 text-sm font-semibold text-emerald-700">Available for appointments</span>}{doctor.isOnline && <span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700"><FaVideo /> Video consultation</span>}</div><p className="mt-5 leading-7 text-gray-600 dark:text-dark-300">{doctor.about}</p><div className="mt-6 grid gap-3 sm:grid-cols-3"><Info label="Hospital" value={doctor.hospital} /><Info label="Patients treated" value={doctor.patientsTreated.toLocaleString()} /><Info label="Reviews" value={`${doctor.rating} / 5 (${doctor.reviewsCount})`} /></div><div className="mt-6"><h3 className="font-bold text-gray-900 dark:text-white">Availability</h3><div className="mt-3 grid gap-2 sm:grid-cols-3">{doctor.availability.map((slot) => <div key={slot.day} className="rounded-xl bg-gray-50 p-3 text-sm dark:bg-dark-700"><p className="font-semibold text-gray-900 dark:text-white">{slot.day}</p><p className="mt-1 text-gray-500 dark:text-dark-300">{slot.time}</p></div>)}</div></div><div className="mt-6"><h3 className="font-bold text-gray-900 dark:text-white">Languages</h3><p className="mt-2 text-gray-600 dark:text-dark-300">{doctor.languages.join(' · ')}</p></div><div className="mt-7 flex flex-wrap gap-3"><button onClick={onClose} className="rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-700 dark:border-dark-600 dark:text-dark-200">Close</button><Link to="/register" className="inline-flex items-center gap-2 rounded-xl bg-primary-600 px-4 py-3 font-semibold text-white"><FaCalendarCheck /> Book appointment · ₹{doctor.consultationFee.toLocaleString()}</Link></div></div></div>
</div>;

const Info = ({ label, value }) => <div className="rounded-xl bg-gray-50 p-3 dark:bg-dark-700"><p className="text-xs font-semibold uppercase tracking-wide text-gray-500">{label}</p><p className="mt-1 font-medium text-gray-900 dark:text-white">{value}</p></div>;

export default DoctorsList;
