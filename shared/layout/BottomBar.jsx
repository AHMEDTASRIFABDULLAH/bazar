import { categoriesData } from "@/lib/category";
import Items from "./Items";
import Link from "next/link";

export default async function BottomBar() {
  const data = await categoriesData();
  const categories = data.categories || [];
  const subCategories = categories.flatMap((cat) => cat.sub_category || []);

  return (
    <div className="flex flex-wrap items-center gap-8 bg-[#F3F3F3] p-3">
      {subCategories.map((sub, index) => (
        <Link key={index} href={`/${sub.slug}`}>
          <Items>{sub.name}</Items>
        </Link>
      ))}
    </div>
  );
}
