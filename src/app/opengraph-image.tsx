import { loadPlaces } from "@/lib/explore/load";
import { sharePicture, shareSize } from "@/lib/explore/share-picture";

export const size = shareSize;
export const contentType = "image/png";
export const alt = "Travelhues, trips made by creators";

export default async function HomeImage() {
  const destinations = (await loadPlaces()).filter(({ place }) => !place.within);
  return sharePicture({
    title: "Trips made by creators",
    note: "Day by day, with a map",
    rows: destinations.map(({ card, trips }) => ({ label: card.name, text: trips[0].title })),
  });
}
