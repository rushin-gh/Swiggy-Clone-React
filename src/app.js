import React from "react";
import ReactDOM from "react-dom/client";
import SwiggyData from "../Data/swiggy-api-response.json";

const Header = () => {
  return (
    <div id="header" className="body-components">
      <div id="logo-container">
        <img
          id="logo"
          src="https://logolook.net/wp-content/uploads/2023/04/Swiggy-Logo.png"
          alt="swiggy-logo"
          width="100px"
        />
      </div>

      <div id="navbar">
        <ul>
          <li>Home</li>
          <li>About us</li>
          <li>Contact</li>
        </ul>
      </div>
    </div>
  );
};

const Body = () => {
  const resList =
    SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;

  return (
    <div id="body" className="body-components">
      <div id="search-container">
        <input type="text" placeholder="Search item" />
        &nbsp;&nbsp;
        <button type="submit">Search</button>
      </div>
      <div id="resto-container">
        {resList.map((restaurant) => (
          <RestoCard key={restaurant.info.id} resDetails={restaurant} />
        ))}
      </div>
    </div>
  );
};

const RestoCard = (props) => {
  const { name, cuisines, avgRating, sla, costForTwo, cloudinaryImageId } =
    props.resDetails.info;

  return (
    <div className="resto-card">
      <div id="resto-card-item-img">
        <img
          src={`https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/${cloudinaryImageId}`}
          alt="Momo Kraft"
          className="sc-iktELE llRbQl"
          width="200px"
          height="200px"
        />
      </div>
      <h2>{name}</h2>
      <h4>{cuisines.join(", ")}</h4>
      <div id="item-details">
        <span>{avgRating}*</span>
        <span>{sla.deliveryTime} Min</span>
        <span>{costForTwo}</span>
      </div>
    </div>
  );
};

const Footer = () => {
  return (
    <div id="footer" className="body-components">
      <h3>Copyright</h3>
      <h3>Links</h3>
      <h3>Address</h3>
      <h3>Contact</h3>
    </div>
  );
};

const App = () => {
  return (
    <div id="app" style={{ backgroundColor: "white" }}>
      <Header />
      <Body />
      {/* <Footer /> */}
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);

// https://www.swiggy.com/dapi/restaurants/list/v5?lat=19.1406452&lng=72.9973562&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING
