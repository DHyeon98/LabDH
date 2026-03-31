export default function SortButton({ label, icon }: { label: string; icon: React.ReactNode }) {
  return (
    <button className="flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#E5E7EB] shadow-sm text-font-gray-dark">
      <span>{icon}</span>
      <span className="font-medium">{label}</span>
    </button>
  );
}
