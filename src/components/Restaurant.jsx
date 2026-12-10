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

  const {
    name,
    areaName,
    cloudinaryImageId,
    cuisines,
    avgRatingString,
    totalRatingsString,
    costForTwoMessage,
    sla,
  } = resInfo.data.cards[2].card.card.info;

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
    <main className="mx-auto max-w-3xl px-4 py-8">
      <div className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row">
        <img
          className="h-40 w-full rounded-xl object-cover sm:w-52"
          src={`${IMG_CDN_URL}/${cloudinaryImageId}`}
          alt={name}
        />
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{name}</h1>
          <p className="mt-1 text-gray-500">{areaName}</p>
          <p className="mt-1 text-sm text-gray-500">{cuisines?.join(", ")}</p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm font-semibold">
            <span className="rounded bg-green-600 px-2 py-0.5 text-white">
              ★ {avgRatingString}
            </span>
            <span className="text-gray-600">({totalRatingsString})</span>
            <span className="text-gray-700">• {sla?.slaString}</span>
            <span className="text-gray-700">• {costForTwoMessage}</span>
          </div>
        </div>
      </div>

      <h2 className="mt-8 mb-4 text-xl font-bold text-gray-900">
        Menu ({menu.length} items)
      </h2>
      <div className="divide-y divide-gray-200 rounded-2xl bg-white px-5 shadow-sm">
        {menu.map((menuItem, idx) => {
          const { name, price, defaultPrice, description, imageId } =
            menuItem.card.info;

          return (
            <div key={idx} className="flex justify-between gap-4 py-5">
              <div className="min-w-0">
                <h3 className="font-semibold text-gray-900">{name}</h3>
                <p className="mt-1 font-medium text-gray-700">
                  ₹{(price ?? defaultPrice) / 100}
                </p>
                {description && (
                  <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                    {description}
                  </p>
                )}
              </div>
              <div className="relative shrink-0">
                {imageId ? (
                  <img
                    className="h-24 w-28 rounded-xl object-cover"
                    src={`${IMG_CDN_URL}/${imageId}`}
                    alt={name}
                  />
                ) : (
                  <div className="h-24 w-28 rounded-xl bg-gray-100" />
                )}
                <button
                  type="button"
                  className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-lg border border-gray-200 bg-white px-6 py-1 text-sm font-bold text-green-600 shadow-md hover:bg-gray-50"
                >
                  ADD
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default Restaurant;
