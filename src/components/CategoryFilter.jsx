const ACADEMIC_OPTIONS = [
  { id: 'Engineering', label: '⚙️ Engineering' },
  { id: 'Management', label: '📊 Management' },
  { id: 'Legal Studies', label: '⚖️ Legal Studies' },
  { id: 'Architecture', label: '📐 Architecture' },
  { id: 'Agriculture', label: '🌾 Agriculture' },
  { id: 'Nursing', label: '🩺 Nursing' },
  { id: 'Allied Science', label: '🔬 Allied Science' },
  { id: 'Education', label: '🎓 Education' },
  { id: 'Liberal Arts', label: '📖 Liberal Arts' },
  { id: 'Forensic Sciences', label: '🔎 Forensic Sciences' },
];

const NON_ACADEMIC_OPTIONS = [
  { id: 'Computer Application', label: '💻 Computer Application' },
  { id: 'Hospitality', label: '🏨 Hospitality' },
  { id: 'Media & Mass Communication', label: '📺 Media & Mass Comm.' },
  { id: 'Design', label: '🎨 Design' },
  { id: 'Others', label: '📁 Others' },
];

function CategoryFilter({ active, onSelect }) {
  return (
    <div className="max-w-4xl mx-auto my-8 flex flex-col md:flex-row items-center justify-center gap-4">
      
      {/* 🎯 ALL BUTTON */}
      <button
        onClick={() => onSelect('all')}
        className={`px-8 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm
          ${active === 'all' ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200 hover:border-navy'}`}
      >
        📋 All Jobs
      </button>

      {/* 🎯 ACADEMICS DROPDOWN */}
      <div className="relative group">
        <select
          value={active}
          onChange={(e) => onSelect(e.target.value)}
          className={`appearance-none cursor-pointer px-8 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm outline-none
            ${ACADEMIC_OPTIONS.find(o => o.id === active) ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200 hover:border-navy'}`}
        >
          <option value="">📚 Academics</option>
          {ACADEMIC_OPTIONS.map(opt => (
            <option key={opt.id} value={opt.id}>{opt.label}</option>
          ))}
        </select>
        {/* Custom arrow icon for the dropdown */}
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
        </div>
      </div>

      {/* 🎯 NON-ACADEMICS DROPDOWN */}
      <div className="relative group">
        <select
          value={active}
          onChange={(e) => onSelect(e.target.value)}
          className={`appearance-none cursor-pointer px-8 py-2.5 rounded-full text-sm font-bold transition-all shadow-sm outline-none
            ${NON_ACADEMIC_OPTIONS.find(o => o.id === active) ? 'bg-navy text-white' : 'bg-white text-navy border border-gray-200 hover:border-navy'}`}
        >
          <option value="">💼 Non-Academics</option>
          {NON_ACADEMIC_OPTIONS.map(opt => (
            <option key={opt.id} value={opt.id}>{opt.label}</option>
          ))}
        </select>
        <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
          <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" fillRule="evenodd"></path></svg>
        </div>
      </div>

    </div>
  );
}

export default CategoryFilter;