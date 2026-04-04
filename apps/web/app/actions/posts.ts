"use server";

import { revalidateTag } from "next/cache";
const API_BASE_URL = process.env.LOCAL_API_URL;

export async function deletePostAction(id: number) {
  const res = await fetch(`${API_BASE_URL}/post/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete post");

  revalidateTag("posts", "max");
  revalidateTag(`post:${id}`, "max");
  revalidateTag("tags", "max");

  return res.json();
}
