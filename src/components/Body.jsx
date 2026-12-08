import SwiggyData from "../data/Swiggy-MockData.json";
import RestaurantCard from "./RestaurantCard";
import RestaurantShimmerContainer from "./RestaurantShimmerContainer";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import {
  SWIGGY_DATA_API,
  RESTAURANT_SHIMMER_COUNT,
  FILTER_RATING,
} from "../data/constants";

const Body = () => {
  // let restaurantList = null;

  const [restaurantList, setRestaurantList] = useState([]);
  const [filteredRestaurantList, setFilteredRestaurantList] = useState([]);
  const [isTopRatedSelected, setIsTopRatedSelected] = useState(false);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    FetchData();
  }, []);

  const FetchData = async () => {
    const data = await fetch(SWIGGY_DATA_API);
    const json = await data.json();

    setRestaurantList(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );
    setFilteredRestaurantList(
      json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    );

    // setRestaurantList(
    //   SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    // );
    // setFilteredRestaurantList(
    //   SwiggyData.data.cards[1].card.card.gridElements.infoWithStyle.restaurants,
    // );
  };

  const GetRestaurantData = async () => {
    const data = await fetch(SWIGGY_DATA_API);
    const json = await data.json();
    return json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
  };

  return filteredRestaurantList.length == 0 ? (
    <RestaurantShimmerContainer count={RESTAURANT_SHIMMER_COUNT} />
  ) : (
    <div id="body" className="body-components">
      <div id="search-container">
        <input
          type="text"
          placeholder="Search item"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        &nbsp;&nbsp;
        <button
          type="submit"
          onClick={async () => {
            const restaurantData = await GetRestaurantData();
            const filteredRestaurants = restaurantData.filter((restaurant) =>
              restaurant.info.name
                .toLowerCase()
                .includes(searchText.toLowerCase()),
            );
            setFilteredRestaurantList(filteredRestaurants);
          }}
        >
          Search
        </button>
      </div>
      <div id="filter-btns">
        <button
          type="submit"
          onClick={() => {
            if (isTopRatedSelected) {
              setFilteredRestaurantList(restaurantList);
              setIsTopRatedSelected(false);
            } else {
              let topRatedRestaurantsList = filteredRestaurantList.filter(
                (res) => res.info.avgRating >= FILTER_RATING,
              );
              setFilteredRestaurantList(topRatedRestaurantsList);
              setIsTopRatedSelected(true);
            }
          }}
        >
          {isTopRatedSelected ? "Reset top rated" : "Top rated"}
        </button>
      </div>
      <div id="resto-container">
        {filteredRestaurantList.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={`/restaurant/${restaurant.info.id}`}
          >
            <RestaurantCard resDetails={restaurant} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
