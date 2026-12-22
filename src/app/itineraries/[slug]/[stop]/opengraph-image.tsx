import { loadTrip } from "@/lib/explore/load";
import { openStop } from "@/lib/explore/pins";
import { sharePicture, shareSize } from "@/lib/explore/share-picture";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "A stop on a Travelhues trip";

export default async function StopImage({ params }: { params: Promise<{ slug: string; stop: string }> }) {
  const { slug, stop } = await params;
  const trip = await loadTrip(slug);
  const days = trip?.days ?? [];
  const at = days.findIndex((day) => openStop(day)?.slug === stop);
  return sharePicture({
    title: days[at] ? openStop(days[at])!.name : "Trips made by creators",
    note: trip && days[at] ? `Day ${at + 1} of ${trip.title}` : "Day by day, with a map",
    rows: days.map((day, index) => ({ label: `Day ${index + 1}`, text: day.title })),
  });
}
