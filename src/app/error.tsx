"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Container className="py-28">
      <p className="font-mono text-sm text-gold">Error</p>
      <h1 className="mt-4 font-serif text-4xl text-paper">
        Something went wrong
      </h1>
      <p className="mt-4 max-w-lg text-mist">
        The page could not be rendered. You can try again, or return to the
        homepage.
      </p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button onClick={reset}>Try again</Button>
        <Button href="/" variant="secondary">
          Home
        </Button>
      </div>
    </Container>
  );
}
