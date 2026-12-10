import RestaurantShimmerContainer from "./RestaurantShimmerContainer";
import useGetRestaurantDetails from "../utils/useGetRestaurantDetails";

import { useParams } from "react-router"; // 776747, 103822, 57238, 758529, 278213, 34932, 776750
import { IMG_CDN_URL } from "../data/constants";

const Restaurant = () => {
  const { resId } = useParams();
  const resInfo = useGetRestaurantDetails(resId);

  if (!resInfo) {
    return <RestaurantShimmerContainer count="10" />;
  }

  const { name, areaName, cloudinaryImageId } =
    resInfo.data.cards[2].card.card.info;

  const menu =
    resInfo.data.cards[3].groupedCard.cardGroupMap.REGULAR.cards.reduce(
      (menuList, item) => {
        const card = item.card?.card;

        if (
          card?.["@type"] ===
          "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory"
        ) {
          return menuList.concat(card.itemCards ?? []);
        }

        return menuList;
      },
      [],
    );

  return (
    <div id="restaurant-page" style={{ padding: "10px" }}>
      <div>
        <img
          style={{ width: "200px", height: "auto" }}
          src={`${IMG_CDN_URL}/${cloudinaryImageId}`}
        />
      </div>
      <h2>
        {name} - {areaName}
      </h2>
      {menu.map((menuItem, idx) => {
        const { name, price } = menuItem.card.info;

        return (
          <div key={idx}>
            <p>
              {name} - {price / 100} Rs
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default Restaurant;
