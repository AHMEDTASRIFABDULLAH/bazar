import axios from "axios";

export async function categoriesData() {
  try {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/home`,
      {
        cache: "force-cache",
      }
    );
    return res.data;
  } catch (err) {
    return [];
  }
}
