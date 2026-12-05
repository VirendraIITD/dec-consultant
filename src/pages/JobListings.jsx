import { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { jobsAPI } from '../lib/api';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import JobCard from '../components/JobCard';
import CategoryFilter from '../components/CategoryFilter';
import Button from '../components/Button';

function JobListings() {
  const [searchParams] = useSearchParams();
  const urlCategory = searchParams.get('category') || 'all'; // ⬅ Reads URL parameter

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [activeCategory, setActiveCategory] = useState(urlCategory);
  const [loading, setLoading] = useState(true);

  // Fetch jobs on load
  useEffect(() => {
    async function fetchJobs() {
      try {
        const data = await jobsAPI.getAllActive();
        setJobs(data);
        
        // Automatically filter based on the URL on load
        if (urlCategory === 'all') {
          setFilteredJobs(data);
        } else {
          const filtered = data.filter((job) => job.category === urlCategory);
          setFilteredJobs(filtered);
        }
      } catch (err) {
        console.error('Error fetching jobs:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchJobs();
  }, [urlCategory]); // Re-run if the URL changes

  // Handle clicking the filter pills on the page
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

      <div className="flex-grow w-full max-w-6xl mx-auto px-4 py-10">
        <h1 className="text-4xl font-bold text-navy text-center mb-2">
          Open Positions
        </h1>
        <p className="text-charcoal/60 text-center mb-4">
          Find your next opportunity at Douglas Educational Consultants
        </p>

        <CategoryFilter active={activeCategory} onSelect={handleCategoryFilter} />

        {loading ? (
          <p className="text-center text-gray-400 py-12">Loading jobs...</p>
        ) : filteredJobs.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-400 mb-4">No jobs found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}

        <div className="bg-navy/5 border-2 border-navy/20 rounded-2xl p-6 text-center mt-10">
          <h3 className="text-lg font-bold text-navy mb-1">
            Didn't find what you're looking for?
          </h3>
          <p className="text-sm text-charcoal/70 mb-4">
            Submit your resume to our Talent Pool.
          </p>
          <Button to="/talent-pool" rounded="rounded-full" className="px-6 py-2">
            📩 Submit Resume Anyway
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default JobListings;