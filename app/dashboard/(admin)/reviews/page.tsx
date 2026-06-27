import { ReviewsClient } from "./ReviewsClient";

export const metadata = {
  title: "Reviews | Riz.Net Dashboard",
  description: "Moderate and manage customer reviews"
};

export default function ReviewsPage() {
  return <ReviewsClient />;
}
