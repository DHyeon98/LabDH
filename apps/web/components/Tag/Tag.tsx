export default function Tag({ tag }: { tag: string }) {
  return (
    <span className="text-sm text-primary bg-primary-light rounded-full px-2 py-1">{tag}</span>
  );
}
