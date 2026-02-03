import { useWishlist } from "../context/WishlistContext";
import RestaurantCard from "../components/RestaurantCard";
import { message } from "antd";

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const [msgApi, contextHolder] = message.useMessage();

  const handleRemove = (id, title) => {
    removeFromWishlist(id);
    msgApi.info(`${title} removed from wishlist ❤️`);
  };

  if (!wishlist.length) {
    return (
      <>
        {contextHolder}
        <p className="z-20 text-center  mt-10 text-gray-400 text-lg font-semibold">
          ❤️ Wishlist empty hai
        </p>
      </>
    );
  }

  return (
    <>
    <div className="min-h-screen">
{contextHolder}
      <div className="z-20  grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 p-6">
        {wishlist.map((item) => (
          <RestaurantCard
            key={item._id}
            data={item}
            isWishlisted={true} // pass prop so heart is filled
            onWishlistToggle={() => handleRemove(item._id, item.title)}
          />
        ))}
      </div>
    </div>
      
    </>
  );
};

export default Wishlist;
