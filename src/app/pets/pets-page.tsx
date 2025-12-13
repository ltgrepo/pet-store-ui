"use client";

import React, {useEffect, useMemo, useState} from "react";
import Link from "next/link";
import {Pet, PetType} from "@/src/domain/pets/types";
import {readPets, writePets} from "@/src/domain/pets/storage";



export function PetsPage({ initialPets = [] }: { initialPets?: Pet[] }) {
    const [pets, setPets] = useState<Pet[]>(initialPets);
    const [hydrated, setHydrated] = useState(false);

    const [showForm, setShowForm] = useState(false);

    // form state
    const [name, setName] = useState("");
    const [type, setType] = useState<PetType>("dog");
    const [age, setAge] = useState<string>("");
    const [errors, setErrors] = useState<string[]>([]);

    function dedupeById(items: Pet[]): Pet[] {
        const map = new Map<number, Pet>();
        for (const p of items) map.set(p.id, p);
        return Array.from(map.values());
    }



    function openForm() {
        setErrors([]);
        setName("");
        setType("dog");
        setAge("");
        setShowForm(true);
    }

    function closeForm() {
        setShowForm(false);
        setErrors([]);
    }

    function validate(): string[] {
        const e: string[] = [];
        if (!name.trim()) e.push("Name is required.");
        if (!type || !String(type).trim()) e.push("Type is required.");

        if (age.trim() === "") e.push("Age is required.");
        else {
            const n = Number(age);
            if (!Number.isInteger(n) || n < 0) e.push("Age must be an integer ≥ 0.");
        }
        return e;
    }

    useEffect(() => {
        const stored = readPets();
        if (stored.length > 0) setPets(stored);
        setHydrated(true);
    }, []);

    const nextId = useMemo(() => {
        const maxId = pets.reduce((acc, p) => Math.max(acc, p.id), 0);
        return maxId + 1;
    }, [pets]);

    function submit() {
        const e = validate();
        if (e.length) {
            setErrors(e);
            return;
        }

        const newPet: Pet = {
            id: nextId,
            name: name.trim(),
            type,
            age: Number(age),
            status: "available",
        };

        setPets((prev) => {
            const next = [newPet, ...prev];
            writePets(next);
            return next;
        });

        closeForm();
    }

    // Form view
    if (showForm) {
        return (
            <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
                <div className="mx-auto max-w-4xl">
                    <header className="flex items-center justify-between py-6">
                        <h1 className="text-3xl font-bold tracking-tight">Pet Inventory</h1>
                    </header>

                    <section
                        data-testid="pet-form"
                        className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
                    >
                        <h2 className="text-xl font-semibold">Add Pet</h2>

                        {errors.length > 0 && (
                            <div
                                data-testid="pet-form-errors"
                                className="mt-4 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-100"
                            >
                                <div className="font-semibold">Fix the following:</div>
                                <ul className="mt-2 list-disc pl-5">
                                    {errors.map((msg) => (
                                        <li key={msg}>{msg}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <div className="mt-6 space-y-4">
                            <label className="block">
                                <div className="text-sm text-zinc-300">Name</div>
                                <input
                                    data-testid="pet-name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                                    placeholder="e.g., Luna"
                                />
                            </label>

                            <label className="block">
                                <div className="text-sm text-zinc-300">Type</div>
                                <select
                                    data-testid="pet-type"
                                    value={type}
                                    onChange={(e) => setType(e.target.value as PetType)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                                >
                                    <option value="dog">dog</option>
                                    <option value="cat">cat</option>
                                    <option value="bird">bird</option>
                                    <option value="other">other</option>
                                </select>
                            </label>

                            <label className="block">
                                <div className="text-sm text-zinc-300">Age</div>
                                <input
                                    data-testid="pet-age"
                                    value={age}
                                    onChange={(e) => setAge(e.target.value)}
                                    className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                                    placeholder="e.g., 3"
                                />
                            </label>
                        </div>

                        <div className="mt-8 flex justify-end gap-2">
                            <button
                                data-testid="pet-cancel"
                                onClick={closeForm}
                                className="rounded-2xl border border-zinc-700 px-4 py-2 font-semibold text-zinc-100 hover:bg-zinc-900"
                            >
                                Cancel
                            </button>

                            <button
                                data-testid="pet-submit"
                                onClick={submit}
                                className="rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200"
                            >
                                Submit
                            </button>
                        </div>
                    </section>
                </div>
            </main>
        );
    }

    // List / empty state view
    return (
        <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
            <div className="mx-auto max-w-4xl">
                <header className="flex items-center justify-between py-6">
                    <h1 className="text-3xl font-bold tracking-tight">Pet Inventory</h1>

                    <button
                        data-testid="pets-add"
                        onClick={openForm}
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
                        <div data-testid="pets-empty-text" className="text-lg font-semibold">
                            No pets available
                        </div>
                        <div className="mt-2 text-zinc-300">
                            Add your first pet to start managing inventory.
                        </div>
                    </section>
                ) : (
                    <section data-testid="pets-list" className="grid gap-4">
                        {pets.map((p) => (
                            <article
                                key={p.id}
                                data-testid={`pet-card-${p.id}`}
                                className="rounded-3xl border border-zinc-800 bg-zinc-900/40 p-5 shadow-xl"
                            >
                                <Link
                                    data-testid={`pet-open-${p.id}`}
                                    href={`/pets/${p.id}`}
                                    className="mt-4 inline-flex w-fit items-center justify-center rounded-2xl bg-white px-3 py-2 text-sm font-semibold text-zinc-900 hover:bg-zinc-200"
                                >
                                    View details
                                </Link>

                                <div
                                    data-testid={`pet-name-${p.id}`}
                                    className="text-lg font-semibold"
                                >
                                    {p.name}
                                </div>

                                <div className="mt-2 grid grid-cols-2 gap-2 text-sm text-zinc-300">
                                    <div>
                                        <span className="text-zinc-400">Type:</span>{" "}
                                        <span data-testid={`pet-type-${p.id}`}>{p.type}</span>
                                    </div>
                                    <div>
                                        <span className="text-zinc-400">Age:</span>{" "}
                                        <span data-testid={`pet-age-${p.id}`}>{p.age}</span>
                                    </div>
                                </div>

                                <div className="mt-3">
                                    <span className="text-zinc-400 text-sm">Status:</span>{" "}
                                    <span
                                        data-testid={`pet-status-${p.id}`}
                                        className={[
                                            "ml-2 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ring-1",
                                            p.status === "available"
                                                ? "bg-emerald-400/10 text-emerald-200 ring-emerald-400/20"
                                                : "bg-zinc-400/10 text-zinc-200 ring-zinc-400/20",
                                        ].join(" ")}
                                    >
                    {p.status}
                  </span>
                                </div>
                            </article>
                        ))}
                    </section>
                )}
            </div>
        </main>
    );
}
