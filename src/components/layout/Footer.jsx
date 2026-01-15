export default function Footer() {
  return (
    <footer
      className="bg-gray-100 border-t-4 border-blue-900 mt-auto"
      role="contentinfo"
    >
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* About */}
        <section>
          <h2 className="text-lg font-bold mb-3 text-blue-900">
            SafeBank Accessibility
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Designed for everyone — supporting visual, motor, and cognitive
            accessibility needs.
          </p>
        </section>

        {/* Links */}
        <nav aria-label="Footer navigation">
          <h2 className="text-lg font-bold mb-3 text-blue-900">
            Quick Links
          </h2>
          <ul className="space-y-2">
            <li>
              <a
                href="/help"
                className="text-blue-700 underline rounded
                           focus:outline-none focus-visible:ring-2
                           focus-visible:ring-blue-600"
              >
                Help & Support
              </a>
            </li>
            <li>
              <a
                href="/security"
                className="text-blue-700 underline rounded
                           focus:outline-none focus-visible:ring-2
                           focus-visible:ring-blue-600"
              >
                Security Information
              </a>
            </li>
          </ul>
        </nav>

        {/* Contact */}
        <section>
          <h2 className="text-lg font-bold mb-3 text-blue-900">
            Contact
          </h2>
          <p className="text-gray-700 font-medium">
            24/7 Support: 1-800-SAFE-BANK
          </p>
          <p className="text-sm mt-4 text-gray-500">
            © {new Date().getFullYear()} SafeBank — Enable Ideathon
          </p>
        </section>
      </div>
    </footer>
  );
}
