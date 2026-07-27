export default function SearchBar({ value, onChange }) {
  return (
    <div className="px-6 -mt-6 relative z-10">
      <div className="max-w-xl mx-auto">
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search posts by title or content..."
          className="w-full bg-white border border-hairline rounded-sm px-4 py-3 shadow-sm focus:outline-none focus:ring-2 focus:ring-mustard font-body text-sm"
        />
      </div>
    </div>
  );
}
