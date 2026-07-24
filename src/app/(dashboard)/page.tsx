import { redirect } from "next/navigation";

// Root dashboard `/` always redirects to the main overview page
export default function DashboardIndexPage() {
  redirect("/students/dashboard");
}
