"use client";

import React, { useEffect, useState } from "react";

import AdopterProfileSection, { type AdopterProfile } from "./adopter-profile";
import {Pet} from "@/src/domain/pets/types";
import {readPets, updatePet} from "@/src/domain/pets/storage";


export default function PetDetailClient({ id }: { id: string }) {
    const [pet, setPet] = useState<Pet | null>(null);
    const [loaded, setLoaded] = useState(false);

    // optional: track saved profile state (Story 5)
    const [adopterSaved, setAdopterSaved] = useState(false);
    const [adopterProfile, setAdopterProfile] = useState<AdopterProfile | null>(null);

    useEffect(() => {
        const n = Number(id);
        if (!Number.isFinite(n)) {
            setPet(null);
            setLoaded(true);
            return;
        }
        const pets = readPets();
        setPet(pets.find((p) => p.id === n) ?? null);
        setLoaded(true);
    }, [id]);

    function onAdopterSaved(profile: AdopterProfile) {
        setAdopterProfile(profile);
        setAdopterSaved(true);
    }

    function adopt() {
        if (!pet) return;
        if (pet.status === "adopted") return;

        const updated = updatePet(pet.id, (p) => ({ ...p, status: "adopted" }));
        if (updated) setPet(updated);
    }

    if (!loaded) {
        return (
            <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
                <div className="mx-auto max-w-4xl">Loading…</div>
            </main>
        );
    }

    if (!pet) {
        return (
            <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
                <div className="mx-auto max-w-4xl">
                    <section
                        data-testid="pet-not-found"
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-10 shadow-xl"
                    >
                        <div className="text-lg font-semibold">Pet not found</div>
                    </section>
                </div>
            </main>
        );
    }

    const isAdopted = pet.status === "adopted";

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
            <div className="mx-auto max-w-4xl">
                <section
                    data-testid="pet-detail"
                    className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 shadow-xl"
                >
                    <div className="flex items-start justify-between gap-4">
                        <h1 data-testid="pet-detail-name" className="text-3xl font-bold tracking-tight">
                            {pet.name}
                        </h1>

                        <button
                            data-testid="pet-adopt"
                            onClick={adopt}
                            disabled={isAdopted}
                            className="rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200 disabled:opacity-40"
                        >
                            Adopt
                        </button>
                    </div>

                    {isAdopted && (
                        <div
                            data-testid="pet-adopted-banner"
                            className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100"
                        >
                            Adopted — this pet is no longer available.
                        </div>
                    )}

                    <div className="mt-6 grid gap-3 text-sm text-zinc-200">
                        <div>
                            <span className="text-zinc-400">Type:</span>{" "}
                            <span data-testid="pet-detail-type">{pet.type}</span>
                        </div>
                        <div>
                            <span className="text-zinc-400">Age:</span>{" "}
                            <span data-testid="pet-detail-age">{pet.age}</span>
                        </div>
                        <div>
                            <span className="text-zinc-400">Status:</span>{" "}
                            <span data-testid="pet-detail-status">{pet.status}</span>
                        </div>
                    </div>
                </section>

                {/* Story 5: REQUIRED for your failing test */}
                <div className="mt-6">
                    <AdopterProfileSection persist={false} onSaved={onAdopterSaved} />
                </div>

                {/* Story 6 will be wired after this passes */}
            </div>
        </main>
    );
}
