const ContactUs = () => {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Contact us</h1>
      <p className="mt-2 text-gray-500">Reach us on the details below</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Email</p>
          <p className="mt-1 font-semibold text-gray-900">
            support@reactapp.com
          </p>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-500">Phone</p>
          <p className="mt-1 font-semibold text-gray-900">755*******</p>
        </div>
      </div>
    </main>
  );
};

export default ContactUs;
