
"use client";

import React, { useState } from "react";
import type { AdopterProfile } from "./types";

export default function AdopterProfileSection({
                                                  persist,
                                                  onSaved,
                                              }: {
    persist: boolean; // reserved for v0/v1; keep false for now
    onSaved: (p: AdopterProfile) => void;
}) {
    const [name, setName] = useState("");
    const [lifestyle, setLifestyle] = useState("");
    const [home, setHome] = useState("");
    const [errors, setErrors] = useState<string[]>([]);
    const [saved, setSaved] = useState(false);

    function validate(): string[] {
        const e: string[] = [];
        if (!name.trim()) e.push("Name is required.");
        if (!lifestyle.trim()) e.push("Lifestyle is required.");
        if (!home.trim()) e.push("Home is required.");
        return e;
    }

    function save() {
        const e = validate();
        if (e.length) {
            setErrors(e);
            setSaved(false);
            return;
        }
        const profile: AdopterProfile = {
            name: name.trim(),
            lifestyle: lifestyle.trim(),
            home: home.trim(),
        };
        setErrors([]);
        setSaved(true);
        onSaved(profile);
    }

    return (
        <section
            data-testid="adopter-profile"
            className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
        >
            <div className="flex items-center justify-between gap-4">
                <div>
                    <h2 className="text-lg font-semibold">Adopter Profile</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                        Enter once, reuse for match evaluation.
                    </p>
                </div>

                <button
                    data-testid="adopter-save"
                    onClick={save}
                    className="rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200"
                >
                    Save
                </button>
            </div>

            {errors.length > 0 && (
                <div
                    data-testid="adopter-errors"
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

            {saved && (
                <div
                    data-testid="adopter-saved"
                    className="mt-4 rounded-2xl border border-emerald-400/20 bg-emerald-400/10 p-4 text-sm text-emerald-100"
                >
                    Saved.
                </div>
            )}

            <div className="mt-5 grid gap-4">
                <label className="block">
                    <div className="text-sm text-zinc-300">Name</div>
                    <input
                        data-testid="adopter-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                    />
                </label>

                <label className="block">
                    <div className="text-sm text-zinc-300">Lifestyle</div>
                    <input
                        data-testid="adopter-lifestyle"
                        value={lifestyle}
                        onChange={(e) => setLifestyle(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                    />
                </label>

                <label className="block">
                    <div className="text-sm text-zinc-300">Home</div>
                    <input
                        data-testid="adopter-home"
                        value={home}
                        onChange={(e) => setHome(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                    />
                </label>
            </div>
        </section>
    );
}
