import { useRouteError } from "react-router";

const Error = () => {
  const error = useRouteError();
  console.log(error);

  return (
    <div id="error-comp">
      <h1>
        {error.status} : {error.statusText}
      </h1>
      <h2>{error.data}</h2>
    </div>
  );
};

export default Error;
