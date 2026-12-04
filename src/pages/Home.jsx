import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button'; // ⬅ Imported the premium Button component

const categories = [
  { name: 'Engineering', icon: '⚙️' },
  { name: 'Management', icon: '📊' },
  { name: 'Legal Studies', icon: '⚖️' },
  { name: 'Architecture', icon: '📐' },
  { name: 'Agriculture', icon: '🌾' },
  { name: 'Nursing', icon: '🩺' },
  { name: 'Allied Science', icon: '🔬' },
  { name: 'Hospitality', icon: '🏨' },
  { name: 'Computer Application', icon: '💻' },
  { name: 'Media & Mass Comm.', icon: '📺' },
  { name: 'Design', icon: '🎨' },
  { name: 'Liberal Arts', icon: '📖' },
  { name: 'Education', icon: '🎓' },
  { name: 'Forensic Sciences', icon: '🔎' },
  { name: 'Others', icon: '📁' },
];

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-cream via-white to-sky/5 px-4 py-16 text-center flex-grow">
        <h1 className="text-5xl font-bold text-navy mb-4">
          Find Your Dream Job
        </h1>
        <p className="text-lg text-charcoal/70 mb-8 max-w-2xl mx-auto">
          Explore opportunities across Engineering, Law, Management, and more.
          Douglas Educational Consultants connects top talent with leading organizations.
        </p>
        
        {/* 🎯 Using the Button component for the Hero CTA */}
        <Button to="/jobs" rounded="rounded-full" className="px-8 text-base">
          Browse Jobs →
        </Button>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="max-w-6xl mx-auto px-4 pb-16 pt-8 w-full">
        <h2 className="text-2xl font-bold text-navy mb-6 text-center">
          Browse by Category
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={`/jobs?category=${cat.name}`}
              /* 🎯 Clean white cards with a Navy border on hover */
              className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300 text-center border-2 border-transparent hover:border-navy flex flex-col items-center justify-center"
            >
              <div className="text-4xl mb-3">{cat.icon}</div>
              <h3 className="font-bold text-navy text-sm">{cat.name}</h3>
            </Link>
          ))}
        </div>
      </section>

      {/* TALENT POOL CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-16 w-full">
        {/* 🎯 Replaced Amber box with a clean Navy-tinted box */}
        <div className="bg-navy/5 border-2 border-navy/20 rounded-2xl p-8 text-center hover:border-navy transition-colors duration-300">
          <h3 className="text-2xl font-bold text-navy mb-2">
            Didn't find a matching role?
          </h3>
          <p className="text-charcoal/70 mb-6">
            Join our Talent Pool — we'll contact you when a suitable job opens.
          </p>
          
          {/* 🎯 Using the Button component for the Talent Pool CTA */}
          <Button to="/talent-pool" rounded="rounded-full" className="px-6 py-2.5">
            📩 Submit Resume
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;