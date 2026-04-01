import SendIcon from "../icons/Send";

export default function Comment() {
  return (
    <div className="mt-12 bg-white rounded-lg shadow-md p-12">
      <h2 className="text-3xl font-bold">Comment (0)</h2>
      <form className="flex items-center gap-3 mt-6">
        <input
          placeholder="Write a comment..."
          className="py-3 px-4 border border-border-gray rounded-lg w-full"
          type="text"
        />
        <button
          className="bg-primary text-white h-[50px] px-6 rounded-lg font-medium flex items-center gap-2"
          type="submit"
        >
          <SendIcon />
          Send
        </button>
      </form>
    </div>
  );
}
