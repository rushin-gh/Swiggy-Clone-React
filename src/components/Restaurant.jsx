import { useEffect, useState } from "react";
import RestaurantMenu from "../data/RestaurantMenu-MockData.json";
import { useParams, useNavigate } from "react-router";
import RestaurantShimmerContainer from "./RestaurantShimmerContainer";
import { IMG_CDN_URL } from "../data/constants";

// 776747, 103822, 57238, 758529, 278213, 34932, 776750

const Restaurant = () => {
  const [resInfo, setResInfo] = useState(null);
  const params = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const FetchData = () => {
      const resId = params.resId;
      const resData = RestaurantMenu.find(
        (res) => res.data.cards[2].card.card.info.id == resId,
      );

      if (!resData) {
        alert("Restaurant data does not exists in database");
        // redirect url
        navigate("/", { replace: true });
      } else {
        console.log(resData);
        setResInfo(resData);
      }
    };

    FetchData();
  }, []);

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

  console.log(menu);
  console.log();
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
