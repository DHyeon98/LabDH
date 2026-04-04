import Image from "next/image";
import { formatYmd } from "../../utils/formatYmd";
import DateIcon from "../icons/Date";
import PopularIcon from "../icons/Popular";
import Tag from "../Tag/Tag";
import { Post } from "../../../api/src/post/entities/post.entity";
import { sanitizePostHtml } from "../../utils/sanitizePostHtml";
const API_BASE_URL = process.env.LOCAL_API_URL;

export default function PostContent({ post }: { post: Post }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="aspect-2.5/1 overflow-hidden relative shrink-0">
        <Image
          className="object-cover"
          src={`${API_BASE_URL}${post.imageUrl}`}
          alt={post.title}
          fill
          unoptimized
        />
      </div>
      <div className="p-12">
        <div className="pb-8 border-b border-border-gray">
          <h2 className="font-bold text-5xl">{post.title}</h2>
          <div className="mt-6 flex items-center gap-6">
            <div className="flex items-center gap-2 text-font-gray-dark">
              <DateIcon width={20} height={20} />
              <p className="text-font-gray-dark">{formatYmd(post.createdAt)}</p>
            </div>
            <button className="flex items-center gap-2 bg-background py-2 px-4 rounded-full">
              <PopularIcon width={20} height={20} />
              <span className="text-sm text-font-gray-dark">0</span>
            </button>
            <Tag tag={post.tag} />
          </div>
        </div>
        <div
          id="content"
          className="mt-8"
          dangerouslySetInnerHTML={{ __html: sanitizePostHtml(post.content) }}
        />
      </div>
    </div>
  );
}
