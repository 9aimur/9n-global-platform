import type { Metadata } from "next";
import { LoginScreen } from "@/components/portal/login-screen";

export const metadata: Metadata = { title: "Candidate login" };

export default function LoginPage() {
  return <LoginScreen title="Candidate login" text="Follow your applications, documents and interviews." />;
}
