import PetDetailClient from "./pet-detail-client";

export default async function PetDetailPage({
                                                params,
                                            }: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    return <PetDetailClient id={id} />;
}
