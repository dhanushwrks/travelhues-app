import { isSampleCreator } from "@/lib/sample-creators";

/** Marks a profile we made up, so nobody takes it for a real person. */
export function SampleBadge({ username }: { username: string }) {
  if (!isSampleCreator(username)) return null;
  return (
    <span className="inline-block w-fit rounded-full bg-foreground px-2.5 py-0.5 text-xs font-medium text-background">
      Sample profile
    </span>
  );
}
