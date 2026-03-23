import axios from "axios";

export const getPosts = async () => {
  const { data } = await axios.get('http://localhost:4000/post');
  return data;
};