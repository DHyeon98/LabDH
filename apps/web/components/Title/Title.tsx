export default function Title({ mainTitle, subTitle }: { mainTitle: string; subTitle: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-5xl font-bold">{mainTitle}</h3>
      <h4 className="text-xl text-font-gray">{subTitle}</h4>
    </div>
  );
}
