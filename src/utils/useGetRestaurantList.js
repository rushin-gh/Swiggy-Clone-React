import { useState, useEffect } from "react";
import { SWIGGY_DATA_API } from "../data/constants";

const useGetRestaurantList = () => {
  const [restaurantList, setRestaurantList] = useState([]);
  const [filteredRestaurantList, setFilteredRestaurantList] = useState([]);

  useEffect(() => {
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

    FetchData();
  }, []);

  return {
    restaurantList,
    filteredRestaurantList,
    setFilteredRestaurantList,
  };
};

export default useGetRestaurantList;
