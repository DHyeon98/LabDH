const API_BASE_URL = process.env.LOCAL_API_URL;

export async function getPosts() {
  const res = await fetch(`${API_BASE_URL}/post`, {
    next: { tags: ["posts"] },
  });
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

export async function getPostDetail(id: number) {
  const res = await fetch(`${API_BASE_URL}/post/${id}`, {
    next: { tags: ["posts", `post:${id}`] },
  });
  if (!res.ok) throw new Error("Failed to fetch post detail");
  return res.json();
}

export async function getTags() {
  const res = await fetch(`${API_BASE_URL}/post/tags`, {
    next: { tags: ["tags"] },
  });
  if (!res.ok) throw new Error("Failed to fetch tags");
  return res.json();
}
