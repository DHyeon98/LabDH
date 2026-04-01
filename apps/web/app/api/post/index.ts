import axios from "axios";

export const getPosts = async () => {
  const { data } = await axios.get("http://localhost:4000/post");
  return data;
};

export const getPostDetail = async (id: number) => {
  const { data } = await axios.get(`http://localhost:4000/post/${id}`);
  return data;
};

export const getTags = async () => {
  const { data } = await axios.get("http://localhost:4000/post/tags");
  return data;
};
