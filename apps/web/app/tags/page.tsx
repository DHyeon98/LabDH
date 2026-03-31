import Title from "../../components/Title/Title";
import TagCard from "../../components/Tags/TagCard/TagCard";
import { TAGS } from "../mocks/tags";

export default function TagsPage() {
  return (
    <div>
      <Title mainTitle="Tags" subTitle="주제별 게시물 살펴보기" />
      <ul className="grid grid-cols-3 items-start gap-4 mt-8">
        {TAGS.map((tag) => (
          <TagCard key={tag.id} tag={tag} />
        ))}
      </ul>
    </div>
  );
}
