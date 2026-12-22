"use client";

import { activityOffer, useActions } from "@/components/explore/actions";

/** Opens the partners for one stop. */
export function BookButton({ words, place, destination }: { words: string; place: string; destination: string }) {
  const { book } = useActions();
  return (
    <button type="button" className="b red" onClick={() => book(activityOffer({ words, place, destination }))}>
      Book now
    </button>
  );
}
