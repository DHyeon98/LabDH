import Link from "next/link";
import Image from "next/image";
import { Post } from "../../../api/src/post/entities/post.entity";
import { formatYmd } from "../../utils/formatYmd";
import Tag from "../Tag/Tag";
import PopularFill from "../icons/PopularFill";
import DateIcon from "../icons/Date";

export default function Card({ post }: { post: Post }) {
  const apiBaseUrl = "http://localhost:4000";
  return (
    <li
      key={post.id}
      className="min-w-0 overflow-hidden rounded-lg shadow-md hover:shadow-lg duration-300 group"
    >
      <Link className="flex min-w-0 flex-col" href={`/posts/${post.id}`}>
        <div className="aspect-5/3 overflow-hidden relative shrink-0">
          <Image
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            src={`${apiBaseUrl}${post.imageUrl}`}
            alt={post.title}
            fill
            unoptimized
          />
        </div>
        <div className="min-w-0 p-6">
          <p className="text-2xl font-bold wrap-break-word line-clamp-2 group-hover:text-primary transition-colors duration-300">
            {post.title}
          </p>
          <div className="flex items-center gap-3 mt-2 mb-3">
            <div className="flex items-center gap-1 text-font-gray-dark">
              <DateIcon width={16} height={16} />
              <p className="text-font-gray-dark text-sm">{formatYmd(post.createdAt)}</p>
            </div>
            <div className="flex items-center gap-1">
              <PopularFill />
              <span className="text-sm text-font-gray-dark">10</span>
            </div>
          </div>
          <Tag tag={post.tag} />
        </div>
      </Link>
    </li>
  );
}
