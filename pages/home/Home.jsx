import Container from "@/shared/Container";
import Banner from "./Banner";
import Card from "./Card";
import CardTitle from "./CardTitle";
import SmallCard from "./SmallCard";
import { categoriesData } from "@/lib/category";
import Featured from "./Featured";

export default async function Home() {
  const data = await categoriesData();
  const products = data.products || [];
  return (
    <div>
      <Banner />
      <Featured/>
      <Container>
        <CardTitle>ALL PRODUCT</CardTitle>
        <Card products={products} />
        <CardTitle>COLLECTION</CardTitle>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8 gap-4">
          <SmallCard data={products} />
        </div>
      </Container>
    </div>
  );
}
