import SwiggyData from "../data/Swiggy-MockData.json";
import RestaurantCard from "./RestaurantCard";
import RestaurantShimmerContainer from "./RestaurantShimmerContainer";
import { useEffect, useState } from "react";
import {
  SWIGGY_DATA_API,
  RESTAURANT_SHIMMER_COUNT,
  FILTER_RATING,
} from "../data/constants";

const Body = (props) => {
  let [restaurantList, setRestaurantList] = useState([]);
  let [isTopRatedSelected, setIsTopRatedSelected] = useState(false);

  useEffect(() => {
    FetchData();
  }, []);

  const FetchData = async () => {
    const data = await fetch(SWIGGY_DATA_API);
    const json = await data.json();

    setRestaurantList(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );
  };

  return restaurantList.length == 0 ? (
    <RestaurantShimmerContainer count={RESTAURANT_SHIMMER_COUNT} />
  ) : (
    <div id="body" className="body-components">
      <div id="search-container">
        <input type="text" placeholder="Search item" />
        &nbsp;&nbsp;
        <button type="submit">Search</button>
      </div>
      <div id="filter-btns">
        <button
          type="submit"
          onClick={() => {
            if (isTopRatedSelected) {
              setRestaurantList(
                SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle
                  .restaurants,
              );
              setIsTopRatedSelected(false);
            } else {
              let topRatedRestaurantsList = restaurantList.filter(
                (res) => res.info.avgRating >= FILTER_RATING,
              );
              setRestaurantList(topRatedRestaurantsList);
              setIsTopRatedSelected(true);
            }
          }}
        >
          {isTopRatedSelected ? "Reset top rated" : "Top rated"}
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
