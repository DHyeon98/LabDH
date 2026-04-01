"use client";
import Title from "../../components/Title/Title";
import TagCard from "../../components/Tags/TagCard/TagCard";
import { useEffect, useState } from "react";
import type { Tag } from "../../types/tag";
import { getTags } from "../api/post";

export default function TagsPage() {
  const [tags, setTags] = useState<Tag[]>([]);
  useEffect(() => {
    const fetchTags = async () => {
      const data = await getTags();
      setTags(data);
    };
    fetchTags();
  }, []);
  if (tags.length === 0) {
    return <div>Loading...</div>;
  }
  return (
    <div>
      <Title mainTitle="Tags" subTitle="주제별 게시물 살펴보기" />
      <ul className="grid grid-cols-3 items-start gap-4 mt-8">
        {tags.map((tag) => (
          <TagCard key={tag.name} tag={tag} />
        ))}
      </ul>
    </div>
  );
}
