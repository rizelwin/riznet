import { ServicesClient } from "./ServicesClient";

export const metadata = {
  title: "Services | Riz.Net Dashboard",
  description: "Manage repair services and orders"
};

export default function ServicesPage() {
  return <ServicesClient />;
}
