import type { Tag } from "../../types/tag";

export default function TagButton({ tags }: { tags: Tag[] }) {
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
