import { TripDetailView } from "@/components/trip-detail-view";

export default async function TripDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <TripDetailView tripId={id} />;
}
