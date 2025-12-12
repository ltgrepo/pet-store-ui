"use client";

import React, { useState } from "react";

type PetType = "dog" | "cat" | "bird" | "other";
type PetStatus = "available" | "adopted";

type Pet = {
  id: number;
  name: string;
  type: PetType;
  ageYears: number;
  status: PetStatus;
};

export default function Home() {
  const [pets] = useState<Pet[]>([]); // v0: empty inventory for TDD empty state
  const [open, setOpen] = useState(false);

  function openModal() {
    setOpen(true);
  }

  return (
      <main className="min-h-screen bg-zinc-950 text-zinc-100 p-6">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <header className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">PawPrint Petstore</h1>
              <p className="mt-1 text-sm text-zinc-300">
                Minimal pet inventory UI (Create + List + Adopt), built TDD-first.
              </p>
            </div>

            <button
                data-testid="pet-add"
                onClick={openModal}
                className="inline-flex items-center justify-center rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200 active:scale-[0.99]"
            >
              Add pet
            </button>
          </header>

          {/* Body */}
          {pets.length === 0 ? (
              <section
                  data-testid="pet-empty"
                  className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-10 shadow-xl"
              >
                <div className="text-lg font-semibold">No pets yet</div>
                <div className="mt-2 text-zinc-300">
                  Add your first pet to start managing inventory and adoptions.
                </div>

                <div className="mt-6">
                  <button
                      onClick={openModal}
                      className="rounded-2xl bg-white px-4 py-2 font-semibold text-zinc-900 hover:bg-zinc-200"
                  >
                    Add a pet
                  </button>
                </div>
              </section>
          ) : (
              <div />
          )}

          {/* Modal placeholder (next TDD step will drive this) */}
          {open && (
              <div
                  data-testid="pet-modal"
                  className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
              >
                <div className="w-full max-w-lg rounded-3xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold">New pet</h2>
                      <p className="mt-1 text-sm text-zinc-400">
                        Next: name, type, age.
                      </p>
                    </div>

                    <button
                        onClick={() => setOpen(false)}
                        className="rounded-xl border border-zinc-800 px-3 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
          )}
        </div>
      </main>
  );
}
