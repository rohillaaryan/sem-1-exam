"use client";

import { formatPrice, stockLabel } from "@/lib/helpers";
import { Item } from "@/lib/types";
import { useState } from "react";
import Image from "next/image";

interface Props {
  item: Item
}

// TODO (Task 3a): replace this inline type with a named interface Props.
export default function ItemCard({ item }: Props) {
  // TODO (Task 3b): add the quantity state here.
  const [qty, setqty] = useState(0);

  return (
    <div className="item">
      {item.stock === 0 && <span className="badge">Sold out</span>}
      <Image src={item.image} alt={item.name} width={400} height={300} sizes="(max-width: 600px) 100vw 240px" />
      <h3>{item.name}</h3>
      <p>{formatPrice(item.price)}</p>
      <p>{stockLabel(item.stock)}</p>
      <button onClick={() => setqty(qty + 1)}>Add to Basket</button>
      <button onClick={() => setqty(0)}>Reset</button>
      <p>Quantity: {qty}</p>

      <p>{qty} in basket, total {formatPrice(qty * item.price)}</p>
    </div>
  );
}

