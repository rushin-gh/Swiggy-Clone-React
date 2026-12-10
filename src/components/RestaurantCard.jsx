import { IMG_CDN_URL } from "../data/constants.js";

const RestaurantCard = (props) => {
  const { name, cuisines, avgRating, sla, costForTwo, cloudinaryImageId } =
    props.resDetails.info;

  const itemImgUrl = `${IMG_CDN_URL}/${cloudinaryImageId}`;

  return (
    <div className="group h-full overflow-hidden rounded-2xl bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <div className="h-44 overflow-hidden">
        <img
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          src={itemImgUrl}
          alt={name}
        />
      </div>
      <div className="p-4">
        <h2 className="truncate text-lg font-bold text-gray-900">{name}</h2>
        <div className="mt-1 flex items-center gap-2 text-sm font-semibold">
          <span className="rounded bg-green-600 px-1.5 py-0.5 text-white">
            ★ {avgRating}
          </span>
          <span className="text-gray-700">{sla.deliveryTime} mins</span>
        </div>
        <p className="mt-1 truncate text-sm text-gray-500">
          {cuisines.join(", ")}
        </p>
        <p className="mt-1 text-sm text-gray-500">{costForTwo}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;
