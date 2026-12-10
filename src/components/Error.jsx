import { useRouteError, Link } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 px-4 text-center">
      <h1 className="text-7xl font-extrabold text-brand">{error.status}</h1>
      <h2 className="mt-2 text-2xl font-semibold text-gray-900">
        {error.statusText}
      </h2>
      <p className="mt-2 text-gray-500">{error.data}</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-brand px-6 py-2 font-semibold text-white hover:bg-brand-dark"
      >
        Back to home
      </Link>
    </div>
  );
};

export default Error;
