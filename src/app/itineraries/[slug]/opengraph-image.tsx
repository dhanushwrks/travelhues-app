import { loadTrip } from "@/lib/explore/load";
import { sharePicture, shareSize } from "@/lib/explore/share-picture";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "A Travelhues trip, day by day";

export default async function TripImage({ params }: { params: Promise<{ slug: string }> }) {
  const trip = await loadTrip((await params).slug);
  const days = trip?.days ?? [];
  return sharePicture({
    title: trip?.title ?? "Trips made by creators",
    note: trip ? `${days.length} days, with a map` : "Day by day, with a map",
    rows: days.map((day, index) => ({ label: `Day ${index + 1}`, text: day.title })),
  });
}
