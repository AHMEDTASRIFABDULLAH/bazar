import { detailsData } from "@/lib/details";
import Details from "@/pages/home/Details";

export default async function Page({ params }) {
  const data = await detailsData({ id: params.slug });
  const product = Array.isArray(data) ? data[0] : data;
  return <Details product={product} />;
}
