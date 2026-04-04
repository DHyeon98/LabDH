import { Post } from "../../../../api/src/post/entities/post.entity";
import { getPostDetail } from "../../lib/post";
import PostContent from "../../../components/PostDetail/PostContent";
import Comment from "../../../components/PostDetail/Comment";

export default async function PostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const post = (await getPostDetail(Number(id))) as Post;

  return (
    <div>
      <PostContent post={post} />
      <Comment />
    </div>
  );
}
