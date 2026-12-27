import { CommentsClient } from "./CommentsClient";

export const metadata = {
  title: "Comments | Riz.Net Dashboard",
  description: "Moderate and manage user comments"
};

export default function CommentsPage() {
  return <CommentsClient />;
}
