import { categoriesData } from "@/lib/category";
import Categorie from "@/pages/home/Categorie";

export default async function Page({ params }) {
  const slug = await params.slug;

  const data = await categoriesData();
  const products = data.products || [];
  const categories = data.categories || [];

  const subCategory = categories
    .flatMap((cat) => cat.sub_category || [])
    .find((sub) => sub.slug === slug);

  let filteredProducts = [];

  if (subCategory) {
    filteredProducts = products.filter(
      (prod) => prod.subcategory_id === subCategory.id
    );

    if (filteredProducts.length === 0) {
      filteredProducts = products.filter(
        (prod) => prod.category_id === subCategory.category_id
      );
    }
  }

  return <Categorie products={filteredProducts} />;
}
