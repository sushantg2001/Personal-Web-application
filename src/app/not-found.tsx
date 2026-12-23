import Link from "next/link";
import { Page } from "@/components/site/page";

export default function NotFound() {
  return (
    <Page
      title="This page doesn't exist"
      intro={
        <>
          Either the link is stale or I moved something and forgot to leave a note. The{" "}
          <Link href="/" className="link text-foreground">
            homepage
          </Link>{" "}
          knows the way.
        </>
      }
    />
  );
}
