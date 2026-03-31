"use client";
import { useState, useEffect } from "react";
import { Post } from "../../../apps/api/src/post/entities/post.entity";
import { getPosts } from "./api/post";
import Title from "../components/Title/Title";
import SortButton from "../components/SortButton/SortButton";
import DateIcon from "../components/icons/Date";
import PopularIcon from "../components/icons/Popular";
import Card from "../components/Card/Card";
import TagButton from "../components/TagButton/TagButton";
import { TAGS } from "./mocks/tags";

export default function Home() {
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
      <Title
        mainTitle="Welcome to LabDH"
        subTitle="Exploring web development, design, and technology"
      />
      <div className="flex items-center justify-between mt-8">
        <TagButton tags={TAGS} />
        <div className="flex items-center gap-2">
          <SortButton label="Date" icon={<DateIcon width={17} height={17} />} />
          <SortButton label="Popularity" icon={<PopularIcon />} />
        </div>
      </div>
      <ul className="grid grid-cols-3 items-start gap-4 mt-8">
        {posts.map((post) => (
          <Card key={post.id} post={post} />
        ))}
      </ul>
    </div>
  );
}
