import LoginPageComponent from "@/component/pages/auth/login";
import { Metadata } from "next";

export const metadata: Metadata = {
   title: "Login - KS Dashboard",
   description: "Page Login For User",
 };

export default function LoginPages(){
    return <LoginPageComponent />
}