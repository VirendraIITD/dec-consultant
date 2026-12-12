import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { jobsAPI } from '../lib/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import CategoryFilter from '../components/CategoryFilter';
import Button from '../components/Button';

function JobListings() {
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all';

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchJobs() {
      try {
        const data = await jobsAPI.getAllActive();
        setJobs(data);
        
        if (urlCategory === 'all') {
          setFilteredJobs(data);
        } else {
          setFilteredJobs(data.filter((j) => j.category === urlCategory));
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [urlCategory]);

  function handleCategoryFilter(category) {
    setActiveCategory(category);
    if (category === 'all') {
      setFilteredJobs(jobs);
    } else {
      setFilteredJobs(jobs.filter((job) => job.category === category));
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-cream">
      <Navbar />

      <div className="flex-grow w-full max-w-6xl mx-auto px-4 py-12">
        <h1 className="text-4xl font-bold text-navy text-center mb-2">
          Open Positions
        </h1>
        <p className="text-charcoal/60 text-center mb-8">
          Find your next opportunity at Douglas Educational Consultants
        </p>

        {/* 🎯 The new dropdowns will appear here */}
        <CategoryFilter active={activeCategory} onSelect={handleCategoryFilter} />

        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading jobs...</p>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl shadow-sm border border-gray-100">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-xl font-bold text-navy mb-2">No jobs found</p>
            <p className="text-charcoal/60">Try selecting a different category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        <div className="bg-navy/5 border-2 border-navy/20 rounded-3xl p-8 text-center mt-12">
          <h3 className="text-xl font-bold text-navy mb-2">
            Didn't find what you're looking for?
          </h3>
          <p className="text-sm text-charcoal/70 mb-6">
            Submit your resume to our Talent Pool and we will contact you when a matching role opens.
          </p>
          <Button to="/talent-pool" rounded="rounded-full" className="px-8 py-3">
            📩 Submit Resume Anyway
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default JobListings;