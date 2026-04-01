"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Post } from "../../../../api/src/post/entities/post.entity";
import { getPostDetail } from "../../api/post";
import PostContent from "../../../components/PostDetail/PostContent";
import Comment from "../../../components/PostDetail/Comment";

export default function PostPage() {
  const { id } = useParams<{ id: string }>();
  const [post, setPost] = useState<Post | null>(null);
  useEffect(() => {
    const fetchPost = async () => {
      const data = await getPostDetail(Number(id));
      setPost(data);
    };
    fetchPost();
  }, [id]);

  if (!post) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <PostContent post={post} />
      <Comment />
    </div>
  );
}
