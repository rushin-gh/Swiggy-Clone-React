import { useState } from "react";

const UserFC = ({ name, email, loc }) => {
  const [count, setCount] = useState(1);
  const [count2, setCount2] = useState(2);
  const [flag, setFlag] = useState(true);

  return (
    <div className="space-y-1 rounded-2xl bg-white p-6 shadow-sm">
      <h1>Count : {count}</h1>
      <h1>Count2 : {count2}</h1>
      <button
        className="rounded-lg bg-brand px-4 py-2 font-semibold text-white hover:bg-brand-dark"
        onClick={() => {
          if (flag) {
            setCount(count + 1);
            setFlag(false);
          } else {
            setCount2(count2 + 1);
            setFlag(true);
          }
        }}
      >
        Increase count values
      </button>
      <h2>{name}</h2>
      <h3>{email}</h3>
      <h3>{loc}</h3>
    </div>
  );
};

export default UserFC;
