import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import RestaurantMenu from "../data/RestaurantMenu-MockData.json";

const useGetRestaurantDetails = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  const navigate = useNavigate();

  useEffect(() => {
    const FetchData = () => {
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

  return resInfo;
};

export default useGetRestaurantDetails;
