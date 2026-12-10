import ItemCard from "@/components/ItemCard";
import Reviews from "@/components/Reviews";
import { items } from "@/lib/menu";
import { countSoldOut } from "@/lib/helpers";
import { Item } from "@/lib/types";
import Image from "next/image";
import dynamic from "next/dynamic";
// use next/image for the hero picture below.
// load Reviews lazily with next/dynamic instead of the normal import above.
const ReviewsLazy = dynamic(() => import("@/components/Reviews"), { ssr: false });

export default function HomePage() {
  return (
    <div>
      <Image src="/hero.svg" alt="Fresh bread on a wooden board" width={1200} height={400} className="hero" priority/>
      <h1>Today&apos;s menu</h1>
      <p>{countSoldOut(items)} items sold out today.</p>
      <div className="grid">
        {items.map((item) => (
          <ItemCard key={item.id} item={item} />
        ))}
      </div>
      <Reviews />
    </div>
  );
}
