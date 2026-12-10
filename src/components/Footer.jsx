const Footer = () => {
  return (
    <footer className="mt-12 bg-gray-900 text-gray-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-10 md:grid-cols-4">
        <div>
          <h3 className="mb-2 text-lg font-bold text-white">Swiggy</h3>
          <p className="text-sm">© 2026 Swiggy Clone. All rights reserved.</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-white">Links</h3>
          <ul className="space-y-1 text-sm">
            <li>Home</li>
            <li>About us</li>
            <li>Grocery</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-white">Address</h3>
          <p className="text-sm">Mumbai, Maharashtra, India</p>
        </div>
        <div>
          <h3 className="mb-2 font-semibold text-white">Contact</h3>
          <p className="text-sm">support@reactapp.com</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
