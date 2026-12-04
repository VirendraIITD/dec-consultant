import { Link } from 'react-router-dom';

function JobCard({ job }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-navy transition-all duration-300 flex flex-col justify-between">
      <div>
        {/* Navy Badge */}
        <span className="inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-navy">
          {job.category}
        </span>

        <h3 className="text-xl font-bold text-navy mt-4 mb-1">
          {job.title}
        </h3>

        <p className="text-sm text-charcoal/60 mb-4">
          📍 {job.location} {job.sub_category && `• ${job.sub_category}`}
        </p>

        <p className="text-sm text-charcoal/80 mb-6 line-clamp-2">
          {job.description}
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-xs font-semibold text-charcoal/50">
          Deadline: {new Date(job.deadline).toLocaleDateString('en-IN')}
        </span>
        <Link
          to={`/jobs/${job.id}`}
          className="text-sm font-bold text-navy hover:text-sky transition-colors"
        >
          View Details →
        </Link>
      </div>
    </div>
  );
}

export default JobCard; // ⬅ THIS LINE IS CRITICAL