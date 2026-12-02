import { NAV_TEXT } from "@/content/mk/nav";

export default function MessagesPage() {
  return (
    <>
      <h1 className="text-2xl font-bold text-gray-900">{NAV_TEXT.messages}</h1>
      <p className="mt-3 text-gray-600">{NAV_TEXT.messagesPlaceholder}</p>
    </>
  );
}
