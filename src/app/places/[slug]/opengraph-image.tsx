import { loadPlaces } from "@/lib/explore/load";
import { sharePicture, shareSize } from "@/lib/explore/share-picture";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "Travelhues trips to this place";

export default async function PlaceImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const found = (await loadPlaces()).find(({ card }) => card.slug === slug);
  return sharePicture({
    title: found ? `${found.place.name} itineraries` : "Trips made by creators",
    note: "Day by day, with a map",
    rows: (found?.trips ?? []).map((trip) => ({ label: `${trip.days.length} days`, text: trip.title })),
  });
}
