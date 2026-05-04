export default function MessageList({ messages }: any) {
  return (
    <div className="flex-1 overflow-y-auto p-4 bg-gray-900 text-white">
      {messages.map((msg: any, index: number) => (
        <div
          key={index}
          className={`mb-2 p-2 rounded w-fit max-w-[70%] ${
            msg.self ? "bg-blue-500 ml-auto" : "bg-gray-800"
          }`}
        >
          {msg.text}
        </div>
      ))}
    </div>
  );
}