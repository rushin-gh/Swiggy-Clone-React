const { useState, useEffect } = require("react");

const useGetOnlineStatus = () => {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    window.addEventListener("online", () => {
      setIsOnline(true);
    });

    window.addEventListener("offline", () => {
      setIsOnline(false);
    });
  });

  return isOnline;
};

export default useGetOnlineStatus;
