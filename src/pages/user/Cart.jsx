import React from "react";
import { LiaGreaterThanSolid } from "react-icons/lia";
import { FaShoppingCart } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import {
  incrementQty,
  decrementQty,
  removeFromCart,
} from "../../store/slice/CartSlice";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <div className="mt-4 w-full h-full flex flex-col gap-2 px-[5%]">
      <div className="flex flex-row items-center gap-2 ml-10">
        <h1 className="uppercase text-black underline text-xl">home</h1>
        <LiaGreaterThanSolid size={20} />
        <h1 className="uppercase text-black text-xl">Cart</h1>
      </div>

      <div className="flex flex-row items-center gap-2">
        <FaShoppingCart />
        <h1 className="text-black text-xl">Your Cart</h1>
      </div>

      {items.length === 0 && <p>Your cart is empty.</p>}

      {items.map((item) => (
        <div key={item.id} className="flex flex-row gap-4 p-4 border-b">
          <img src={item.image} alt={item.name} className="w-32 h-32" />
          <div className="flex flex-col gap-2">
            <h1 className="text-sm text-black">{item.name}</h1>
            <div className="flex flex-row gap-2 items-center">
              <button
                onClick={() => dispatch(decrementQty(item.id))}
                className="h-7 w-7 rounded-md bg-black text-white"
              >
                -
              </button>
              <span>{item.qty}</span>
              <button
                onClick={() => dispatch(incrementQty(item.id))}
                className="h-7 w-7 rounded-md bg-black text-white"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(item.id))}
                className="px-1 py-1 rounded-md bg-black"
              >
                <MdDelete color="white" />
              </button>
            </div>
            <h1 className="text-black text-xl">₹ {item.price * item.qty}</h1>
          </div>
        </div>
      ))}

      <div className="h-40 w-96 border border-black flex flex-col gap-5 p-5 mt-5">
        <h1>Summary</h1>
        <div className="flex flex-row items-center justify-between">
          <h1>Total</h1>
          <p>₹{total}</p>
        </div>
        <button className="bg-black text-white rounded-md p-2">
          Check Out
        </button>
      </div>
    </div>
  );
};

export default Cart;
