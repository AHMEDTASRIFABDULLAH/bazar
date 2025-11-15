import axios from "axios";

export async function filterData() {
  try {
    const res = await axios.get(`${process.env.NEXT_PUBLIC_API_BASE_URL}/home`);
    return res.data;
  } catch (err) {
    return [];
  }
}
