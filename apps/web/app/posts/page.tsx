"use client";
import Title from "../../components/Title/Title";
import Card from "../../components/Card/Card";
import { getPosts } from "../api/post";
import { useState, useEffect } from "react";
import { Post } from "../../../api/src/post/entities/post.entity";

export default function PostsPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const data = await getPosts();
      setPosts(data);
    };
    fetchPosts();
  }, []);

  if (posts.length === 0) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <Title mainTitle="All Posts" subTitle="최신 게시물 모아보기" />
      <ul className="grid grid-cols-3 items-start gap-4 mt-8">
        {posts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
}
