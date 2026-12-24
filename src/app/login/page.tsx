import { preferences } from "@/src/lib/preferences";
import LoginForm from "@/src/components/LoginForm";
import { Logo } from "@/src/components/Navbar";
export default async function LoginPage() {
  return (
    <LoginForm>
      <Logo light config={await preferences()} />
    </LoginForm>
  );
}
