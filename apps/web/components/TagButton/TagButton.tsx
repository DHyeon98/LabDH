export default function TagButton({ tags }: { tags: string[] }) {
  return (
    <ul className="flex items-center gap-2 flex-wrap">
      {tags.map((tag) => (
        <li key={tag}>
          <button className="text-font-gray-dark bg-white font-medium py-2 px-3 rounded-lg">
            {tag}
          </button>
        </li>
      ))}
    </ul>
  );
}
