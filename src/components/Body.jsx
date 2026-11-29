import SwiggyData from "../data/Swiggy-MockData.json";
import RestaurantCard from "./RestaurantCard";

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
          <RestaurantCard key={restaurant.info.id} resDetails={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
