import Link from "next/link";

export default function AuthToggle() {
  return (
    <p className="auth-toggle">
      Don't have an account?{" "}
      <Link href="/signup">Sign up</Link>
    </p>
  );
}