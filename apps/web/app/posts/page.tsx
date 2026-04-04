import Title from "../../components/Title/Title";
import Card from "../../components/Card/Card";
import { getPosts } from "../lib/post";
import { Post } from "../../../api/src/post/entities/post.entity";

export default async function PostsPage() {
  const posts = (await getPosts()) as Post[];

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
