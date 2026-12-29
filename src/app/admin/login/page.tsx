import type { Metadata } from "next";
import { LoginScreen } from "@/components/portal/login-screen";

export const metadata: Metadata = { title: "Staff login" };

export default function LoginPage() {
  return <LoginScreen title="Staff login" text="For 9N Global Recruitment staff only." />;
}
