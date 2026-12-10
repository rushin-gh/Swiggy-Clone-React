import RestaurantShimmer from "./RestaurantShimmer";

const RestaurantShimmerContainer = (props) => {
  const { count } = props;

  return (
    <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {Array.from({ length: count }, (_, index) => {
        return <RestaurantShimmer key={index} />;
      })}
    </div>
  );
};

export default RestaurantShimmerContainer;
