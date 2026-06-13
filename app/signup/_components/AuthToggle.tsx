import Link from "next/link";

export default function AuthToggle() {
  return (
    <p className="auth-toggle">
      Already have an account?{" "}
      <Link href="/login">Log in</Link>
    </p>
  );
}
