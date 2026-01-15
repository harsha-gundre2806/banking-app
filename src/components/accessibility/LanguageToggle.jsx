export default function LanguageToggle({ isSimplified, onToggle }) {
  return (
    <section
      className="p-4 bg-gray-50 border-l-4 border-blue-700 rounded-md"
      aria-labelledby="lang-toggle-title"
    >
      <div className="flex items-center justify-between gap-4">
        <div>
          <h3 id="lang-toggle-title" className="font-bold text-lg">
            Simplified Language
          </h3>
          <p className="text-sm text-gray-600">
            Replaces complex banking terms with easy-to-understand words.
          </p>
        </div>

        <button
          type="button"
          role="switch"
          aria-checked={isSimplified}
          aria-label="Enable simplified language"
          onClick={onToggle}
          className={`relative inline-flex h-8 w-14 rounded-full transition-colors
            focus:outline-none focus-visible:ring-4 focus-visible:ring-blue-600
            ${isSimplified ? "bg-green-600" : "bg-gray-400"}`}
        >
          <span
            className={`inline-block h-6 w-6 bg-white rounded-full transform transition-transform
              ${isSimplified ? "translate-x-7" : "translate-x-1"}`}
          />
        </button>
      </div>
    </section>
  );
}
