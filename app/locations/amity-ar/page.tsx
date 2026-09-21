import LocationPageTemplate from "@/components/locations/LocationPageTemplate";
import { amityLocation } from "@/data/locations/amity";

export const metadata = amityLocation.metadata;

export default function AmityPage() {
  return <LocationPageTemplate data={amityLocation} />;
}
