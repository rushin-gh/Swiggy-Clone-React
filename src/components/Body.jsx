import RestaurantCard from "./RestaurantCard";
import RestaurantShimmerContainer from "./RestaurantShimmerContainer";
import { useState } from "react";
import { Link } from "react-router";
import useGetRestaurantList from "../utils/useGetRestaurantList";
import {
  SWIGGY_DATA_API,
  RESTAURANT_SHIMMER_COUNT,
  FILTER_RATING,
} from "../data/constants";

const Body = () => {
  const [isTopRatedSelected, setIsTopRatedSelected] = useState(false);
  const [searchText, setSearchText] = useState("");

  const { restaurantList, filteredRestaurantList, setFilteredRestaurantList } =
    useGetRestaurantList();

  const GetRestaurantData = async () => {
    const data = await fetch(SWIGGY_DATA_API);
    const json = await data.json();
    return json.data.cards[1].card.card.gridElements.infoWithStyle.restaurants;
  };

  return filteredRestaurantList.length == 0 ? (
    <RestaurantShimmerContainer count={RESTAURANT_SHIMMER_COUNT} />
  ) : (
    <main className="mx-auto max-w-7xl px-4 py-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-bold text-gray-900">
          Restaurants near you
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex overflow-hidden rounded-full border border-gray-300 bg-white focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/30">
            <input
              className="w-56 px-4 py-2 outline-none"
              type="text"
              placeholder="Search restaurants..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
            <button
              className="bg-brand px-5 font-semibold text-white transition-colors hover:bg-brand-dark"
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
          <button
            className={`rounded-full border px-4 py-2 font-medium transition-colors ${
              isTopRatedSelected
                ? "border-brand bg-brand/10 text-brand"
                : "border-gray-300 bg-white text-gray-700 hover:border-gray-400"
            }`}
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
            {isTopRatedSelected ? "✕ Top rated" : `Ratings ${FILTER_RATING}+`}
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredRestaurantList.map((restaurant) => (
          <Link
            key={restaurant.info.id}
            to={`/restaurant/${restaurant.info.id}`}
          >
            <RestaurantCard resDetails={restaurant} />
          </Link>
        ))}
      </div>
    </main>
  );
};

export default Body;
