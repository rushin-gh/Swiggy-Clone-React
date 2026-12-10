const RestaurantShimmer = () => {
  return (
    <div className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm">
      <div className="h-44 bg-gray-200"></div>
      <div className="space-y-2 p-4">
        <div className="h-5 w-3/4 rounded bg-gray-200"></div>
        <div className="h-4 w-1/2 rounded bg-gray-200"></div>
        <div className="h-4 w-2/3 rounded bg-gray-200"></div>
      </div>
    </div>
  );
};

export default RestaurantShimmer;
