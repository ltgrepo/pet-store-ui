"use client";

import React, { useEffect, useMemo, useState } from "react";

export type AdopterProfile = {
    name: string;
    lifestyle: string;
    home: string;
};

type Props = {
    persist?: boolean; // v0 default false (session-only)
    onSaved?: (profile: {name: string; lifestyle: string; home: string}) => void;
};

const STORAGE_KEY = "adopterProfile";

export default function AdopterProfileSection({ persist = false, onSaved }: Props) {
    const [name, setName] = useState("");
    const [lifestyle, setLifestyle] = useState("");
    const [home, setHome] = useState("");
    const [errors, setErrors] = useState<string[]>([]);
    const [saved, setSaved] = useState(false);
    const [hydrated, setHydrated] = useState(!persist);

    // optional persistence: hydrate once on mount
    useEffect(() => {
        if (!persist) return;
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const p = JSON.parse(raw);
                if (p?.name) setName(String(p.name));
                if (p?.lifestyle) setLifestyle(String(p.lifestyle));
                if (p?.home) setHome(String(p.home));
                setSaved(true);
            }
        } catch {}
        setHydrated(true);
    }, [persist]);

    const profile: AdopterProfile = useMemo(
        () => ({ name: name.trim(), lifestyle: lifestyle.trim(), home: home.trim() }),
        [name, lifestyle, home]
    );

    function validate(): string[] {
        const e: string[] = [];
        if (!profile.name) e.push("Name is required.");
        if (!profile.lifestyle) e.push("Lifestyle is required.");
        if (!profile.home) e.push("Home is required.");
        return e;
    }

    function save() {
        const e = validate();
        if (e.length) {
            setErrors(e);
            setSaved(false);
            return;
        }
        setErrors([]);
        setSaved(true);
        onSaved?.(profile);

        if (persist) {
            try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
            } catch {}
        }
    }

    // avoid SSR/client mismatch if persist=true
    if (!hydrated) {
        return (
            <section
                data-testid="adopter-profile"
                className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
            >
                <div className="text-sm text-zinc-300">Loading adopter profile…</div>
            </section>
        );
    }

    return (
        <section
            data-testid="adopter-profile"
            className="mt-6 rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6 shadow-xl"
        >
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-lg font-semibold">Adopter Profile</h2>
                    <p className="mt-1 text-sm text-zinc-400">
                        Used for match evaluations (v0: single profile).
                    </p>
                </div>
                {saved && (
                    <div
                        data-testid="adopter-saved"
                        className="rounded-full bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/20"
                    >
                        Saved
                    </div>
                )}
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

            <div className="mt-5 grid gap-4">
                <label className="block">
                    <div className="text-sm text-zinc-300">Name</div>
                    <input
                        data-testid="adopter-name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                        placeholder="e.g., Arthur"
                    />
                </label>

                <label className="block">
                    <div className="text-sm text-zinc-300">Lifestyle</div>
                    <input
                        data-testid="adopter-lifestyle"
                        value={lifestyle}
                        onChange={(e) => setLifestyle(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                        placeholder="e.g., Active runner, works remote"
                    />
                </label>

                <label className="block">
                    <div className="text-sm text-zinc-300">Home</div>
                    <input
                        data-testid="adopter-home"
                        value={home}
                        onChange={(e) => setHome(e.target.value)}
                        className="mt-2 w-full rounded-2xl border border-zinc-800 bg-zinc-900/50 px-3 py-2 outline-none focus:border-zinc-600"
                        placeholder="e.g., Apartment, no yard"
                    />
                </label>
            </div>

            <div className="mt-6 flex justify-end">
                <button
                    data-testid="adopter-save"
                    onClick={save}
                    className="rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200"
                >
                    Save profile
                </button>
            </div>
        </section>
    );
}
