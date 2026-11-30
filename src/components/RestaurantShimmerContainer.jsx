import RestaurantShimmer from "./RestaurantShimmer";

const RestaurantShimmerContainer = (props) => {
  const { count } = props;

  console.log(`count : ${count}`);

  return (
    <div id="resto-shimmer-container">
      {Array.from({ length: count }, (_, index) => {
        return <RestaurantShimmer key={index} />;
      })}
    </div>
  );
};

export default RestaurantShimmerContainer;
