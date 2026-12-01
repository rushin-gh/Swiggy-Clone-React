import RestaurantShimmer from "./RestaurantShimmer";

const RestaurantShimmerContainer = (props) => {
  const { count } = props;

  return (
    <div id="resto-shimmer-container">
      {Array.from({ length: count }, (_, index) => {
        return <RestaurantShimmer key={index} />;
      })}
    </div>
  );
};

export default RestaurantShimmerContainer;
