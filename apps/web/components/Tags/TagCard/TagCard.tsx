import Link from "next/link";
import type { Tag } from "../../../types/tag";
import Image from "next/image";

export default function TagCard({ tag }: { tag: Tag }) {
  return (
    <li className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow duration-300 group">
      <Link href={`/tags/${tag.name}`}>
        <div className="flex items-center justify-between gap-2">
          <Image src={"/tag.svg"} alt={tag.name} width={24} height={24} />
          <p className="font-bold text-2xl text-font-gray-light">{tag.count}</p>
        </div>
        <p className="mt-3 font-semibold text-xl group-hover:text-primary transition-colors duration-300">
          {tag.name}
        </p>
        <p className="mt-2 text-sm text-font-gray-light">{tag.count} posts</p>
      </Link>
    </li>
  );
}
