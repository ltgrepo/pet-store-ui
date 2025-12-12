"use client";

import React, { useState } from "react";

export default function PetsPage() {
    // v0: empty inventory
    const [pets] = useState<any[]>([]);
    const [showForm, setShowForm] = useState(false);

    if (showForm) {
        return (
            <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
                <div className="mx-auto max-w-4xl">
                    <div
                        data-testid="pet-form"
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
                    >
                        <h1 className="text-2xl font-semibold">Add Pet</h1>
                        <p className="mt-2 text-sm text-zinc-300">
                            Form fields come next (TDD).
                        </p>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
            <div className="mx-auto max-w-4xl">
                <header className="flex items-center justify-between py-6">
                    <h1 className="text-3xl font-bold tracking-tight">Pet Inventory</h1>

                    <button
                        data-testid="pets-add"
                        onClick={() => setShowForm(true)}
                        className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200 active:scale-[0.99]"
                    >
                        Add Pet
                    </button>
                </header>

                {pets.length === 0 ? (
                    <section
                        data-testid="pets-empty"
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-10 shadow-xl"
                    >
                        <div
                            data-testid="pets-empty-text"
                            className="text-lg font-semibold"
                        >
                            No pets available
                        </div>
                        <div className="mt-2 text-zinc-300">
                            Add your first pet to start managing inventory.
                        </div>
                    </section>
                ) : (
                    <section className="grid gap-4">
                        {pets.map((p) => (
                            <div key={p.id} data-testid={`pet-card-${p.id}`} />
                        ))}
                    </section>
                )}
            </div>
        </main>
    );
}
