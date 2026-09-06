import { DatabaseClient } from "./DatabaseClient";

export const metadata = {
  title: "Database | Riz.Net Dashboard",
  description: "Monitor and manage your database"
};

export default function DatabasePage() {
  return <DatabaseClient/>;
}
