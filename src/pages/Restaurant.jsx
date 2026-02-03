import { useParams } from "react-router-dom";

const Restaurant = () => {
  const { id } = useParams();

  return (
    <div className="container mt-4">
      <h3>Restaurant ID: {id}</h3>
      <p>Menu will be shown here</p>
    </div>
  );
};

export default Restaurant;
