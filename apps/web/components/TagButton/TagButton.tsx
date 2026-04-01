"use client";
import { getTags } from "../../app/api/post";
import type { Tag } from "../../types/tag";
import { useEffect, useState } from "react";

export default function TagButton() {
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
    <ul className="flex items-center gap-2 flex-wrap">
      {tags.map((tag) => (
        <li key={tag.name}>
          <button className="text-font-gray-dark bg-white font-medium py-2 px-3 rounded-lg">
            {tag.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
