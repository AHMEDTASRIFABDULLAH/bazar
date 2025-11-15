import axios from "axios";

export async function detailsData({id}) {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/product/${id}`);
    return res.data;
  } catch (err) {
    return [];
  }
}