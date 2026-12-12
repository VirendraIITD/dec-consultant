import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      {/* HERO SECTION */}
      <section className="bg-gradient-to-br from-cream via-white to-sky/5 px-4 py-24 text-center flex-grow flex flex-col justify-center items-center">
        <h1 className="text-5xl md:text-6xl font-bold text-navy mb-6">
          Find Your Dream Job
        </h1>
        <p className="text-xl text-charcoal/70 mb-10 max-w-2xl mx-auto">
          Explore opportunities across Engineering, Law, Management, and more.
          Douglas Educational Consultants connects top talent with leading organizations.
        </p>
        
        <Button to="/jobs" rounded="rounded-full" className="px-10 py-4 text-lg">
          Browse All Jobs →
        </Button>
      </section>

      {/* TALENT POOL CTA */}
      <section className="max-w-4xl mx-auto px-4 pb-20 w-full">
        <div className="bg-navy/5 border-2 border-navy/20 rounded-3xl p-10 text-center hover:border-navy transition-colors duration-300">
          <h3 className="text-2xl font-bold text-navy mb-3">
            Didn't find a matching role?
          </h3>
          <p className="text-charcoal/70 mb-6 max-w-lg mx-auto">
            Join our Talent Pool — we'll contact you when a suitable job opens.
          </p>
          
          <Button to="/talent-pool" rounded="rounded-full" className="px-8 py-3">
            📩 Submit Resume
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Home;