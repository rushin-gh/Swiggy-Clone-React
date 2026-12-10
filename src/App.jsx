import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Error from "./components/Error";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Restaurant from "./components/Restaurant";
import useGetOnlineStatus from "./utils/useGetOnlineStatus";
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";

const Grocery = lazy(() => import("./components/Grocery"));

const App = () => {
  const isOnline = useGetOnlineStatus();

  if (!isOnline) {
    return (
      <div className="flex min-h-screen items-center justify-center text-2xl font-semibold text-gray-700">
        You're offline! Check your internet connection.
      </div>
    );
  }

  return (
    <div id="app" className="flex min-h-screen flex-col">
      <Header />
      <div className="flex-1">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

const AppRouter = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Body />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
      {
        path: "/contact",
        element: <ContactUs />,
      },
      {
        path: "/restaurant/:resId?",
        element: <Restaurant />,
      },
      {
        path: "/restaurant/:resId?",
        element: <Restaurant />,
      },
      {
        path: "/grocery",
        element: (
          <Suspense
            fallback={
              <h1 className="py-12 text-center text-xl text-gray-500">Loading...</h1>
            }
          >
            <Grocery />
          </Suspense>
        ),
      },
    ],
    errorElement: <Error />,
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<RouterProvider router={AppRouter} />);
