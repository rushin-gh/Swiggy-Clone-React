import SwiggyData from "../data/Swiggy-MockData.json";
import RestaurantCard from "./RestaurantCard";
import { useState } from "react";

const Body = () => {
  let [restaurantList, setrestaurantList] = useState(
    SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
  );
  const rating = 4.5;

  return (
    <div id="body" className="body-components">
      {/* <div id="search-container">
        <input type="text" placeholder="Search item" />
        &nbsp;&nbsp;
        <button type="submit">Search</button>
      </div> */}
      <div id="filter-btns">
        <button
          type="submit"
          onClick={() => {
            let topRatedRestaurantsList = restaurantList.filter(
              (res) => res.info.avgRating >= rating,
            );
            setrestaurantList(topRatedRestaurantsList);
          }}
        >
          Click
        </button>
        <button
          type="submit"
          onClick={() => {
            setrestaurantList(
              SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle
                .restaurants,
            );
          }}
        >
          Reset
        </button>
      </div>
      <div id="resto-container">
        {restaurantList.map((restaurant) => (
          <RestaurantCard key={restaurant.info.id} resDetails={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
