import ReactDOM from "react-dom/client";
import Header from "./components/Header";
import Body from "./components/Body";
import Footer from "./components/Footer";
import Error from "./components/Error";
import AboutUs from "./components/AboutUs";
import ContactUs from "./components/ContactUs";
import Restaurant from "./components/Restaurant";
import useGetOnlineStatus from "./utils/useGetOnlineStatus";
// import Grocery from "./components/Grocery";
import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider, Outlet } from "react-router";

const Grocery = lazy(() => import("./components/Grocery"));

const App = () => {
  const isOnline = useGetOnlineStatus();

  if (!isOnline) {
    return <h2>You're offlne!</h2>;
  }

  return (
    <div id="app" style={{ backgroundColor: "white" }}>
      <Header />
      <Outlet />
      {/* <UserFC
        name={"Rushi"}
        email={"dummyuser@gmail.com"}
        loc={"Navi Mumbai"}
      />
      <UserCC name={"Vijay"} email={"dummyuser2@gmail.com"} loc={"Latur"} /> */}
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
          <Suspense fallback={<h1>Wait!</h1>}>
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
