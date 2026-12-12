import Link from "next/link";
import Card from "@/components/Card";

export default function LoginRequired() {
  return (
    <Card>
      <p>You need to log in.</p>
      <Link href="/login" className="mt-4 inline-block underline">
        Log in
      </Link>
    </Card>
  );
}
