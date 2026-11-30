import { redirect } from "next/navigation";

// No login: every visit to /login goes straight to the app.
export default function LoginPage() {
  redirect("/");
}
