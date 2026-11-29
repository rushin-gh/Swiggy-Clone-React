import { IMG_CDN_URL } from "../data/constants.js";

const RestaurantCard = (props) => {
  const { name, cuisines, avgRating, sla, costForTwo, cloudinaryImageId } =
    props.resDetails.info;

  const itemImgUrl = `${IMG_CDN_URL}/${cloudinaryImageId}`;

  return (
    <div className="resto-card">
      <div id="resto-card-item-img">
        <img
          src={itemImgUrl}
          alt="Momo Kraft"
          className="sc-iktELE llRbQl"
          width="200px"
          height="200px"
        />
      </div>
      <h2>{name}</h2>
      <h4>{cuisines.join(", ")}</h4>
      <div id="item-details">
        <span>{avgRating}*</span>
        <span>{sla.deliveryTime} Min</span>
        <span>{costForTwo}</span>
      </div>
    </div>
  );
};

export default RestaurantCard;
