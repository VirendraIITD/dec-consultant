import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Button from '../components/Button';

function AboutUs() {
  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <div className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy py-20 text-center relative overflow-hidden">
          {/* Decorative background circles */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-sky/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 px-4">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
              About Us
            </h1>
            <p className="text-lg text-gray-300 max-w-2xl mx-auto">
              Building bridges between exceptional educators and leading educational institutions.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="max-w-4xl mx-auto px-4 -mt-10 relative z-20">
          <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-gray-100">
            
            <div className="text-center mb-10">
              <span className="text-sky font-bold tracking-widest text-sm uppercase">Our Purpose</span>
              <h2 className="text-3xl font-bold text-navy mt-2">
                Dedicated to making a difference.
              </h2>
            </div>
            
            <p className="text-lg text-charcoal/80 leading-relaxed text-center max-w-3xl mx-auto mb-12">
              Dedicated to establish and maintain a positive difference to your staffing needs, we at <strong className="text-navy font-semibold">Douglas Educational Consultants</strong>, are a headhunting and manpower recruitment firm of high repute and acknowledgment. We have gained this gratitude by providing commendable customer service and competent employees to various reputed Educational Institutes.
            </p>

            {/* 3 Pillars */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-sky/10 rounded-2xl flex items-center justify-center text-3xl mb-4">🎯</div>
                <h3 className="font-bold text-navy mb-2">Our Mission</h3>
                <p className="text-sm text-charcoal/60">To provide competent employees and exceptional service to educational institutes.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-navy/5 rounded-2xl flex items-center justify-center text-3xl mb-4">🤝</div>
                <h3 className="font-bold text-navy mb-2">Our Promise</h3>
                <p className="text-sm text-charcoal/60">To establish and maintain a positive difference in your staffing needs.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 mx-auto bg-emerald/10 rounded-2xl flex items-center justify-center text-3xl mb-4">🏆</div>
                <h3 className="font-bold text-navy mb-2">Our Reputation</h3>
                <p className="text-sm text-charcoal/60">Recognized by various reputed institutes for our high-quality recruitment.</p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="max-w-4xl mx-auto px-4 py-20 text-center">
          <h3 className="text-3xl font-bold text-navy mb-4">Ready to find the perfect fit?</h3>
          <p className="text-charcoal/60 mb-10 max-w-2xl mx-auto">
            Whether you are an institute looking to hire top talent or a candidate looking for your next role, we are here to help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button to="/partner-with-us" rounded="rounded-full" className="px-8 py-3">
              Hire Talent
            </Button>
            {/* Simple clean HTML link for the secondary button so it doesn't get overwritten */}
            <Link 
              to="/jobs" 
              className="px-8 py-3 rounded-full font-bold text-navy border-2 border-navy hover:bg-navy hover:text-white transition-colors duration-300"
            >
              Browse Jobs
            </Link>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}

export default AboutUs;