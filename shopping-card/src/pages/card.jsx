import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartTile from "../components/cart-tile";

export default function Cart() {
  const [totalCard, setTotalCard] = useState(0);
  const cart = useSelector((state) => state.cart);

  useEffect(() => {
    setTotalCard(cart.reduce((acc, curr) => acc + curr.price, 0));
  }, [cart]);

  console.log(cart, totalCard);
  return (
    <div className="flex justify-center">
      {cart && cart.length ? (
        <div className="flex flex-col md:flex-row justify-center items-center gap-10">

          <div className="min-h-[80vh] grid md:grid-cols-2 max-w-6xl mx-auto">
            <div className="flex flex-col justify-center items-center p-3">
              {cart.map((cartItem) => (
                <CartTile key={cartItem.id} cartItem={cartItem} />
              ))}
            </div>
          </div>

          <div className="w-[300px]">
            <div className="flex flex-col justify-center items-center p-5 space-y-3 mt-10">
              <h1 className="font-bold text-lg text-red-800">
                Your cart Summary
              </h1>

              <p>
                <span className="text-gray-800 font-bold">total item</span>
                <span className="ml-2">{cart.length}</span>
              </p>

              <p>
                <span className="text-gray-800 font-bold">total amount</span>
                <span className="ml-2">{totalCard}</span>
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="min-h-[60vh] flex flex-col items-center justify-center ">
          <h1 className="text-gray-800 font-bold text-xl mb-2">
            your cart is empty
          </h1>

          <Link to="/">
            <button
              className="bg-red-950 hover:bg-red-800 transition cursor-pointer
             text-white border-2 rounded-lg font-bold p-4"
            >
              SHOP NOW
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
