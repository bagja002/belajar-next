import RegisterPageComponent from "@/component/pages/auth/register";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Register - KS Dashboard",
  description: "Page Login For User",
};

export default function LoginPages() {
  return <RegisterPageComponent />;
}
