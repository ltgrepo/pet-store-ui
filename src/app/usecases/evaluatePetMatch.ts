import {PetRepository} from "@/src/ports/PetRepository";
import {AdopterProfileRepository} from "@/src/ports/AdopterProfileRepository";
import {evaluateMatch} from "@/src/lib/match/evaluateMatch";


export class MissingAdopterProfileError extends Error {}
export class PetNotFoundError extends Error {}

export function evaluatePetMatch(
    petsRepo: PetRepository,
    profileRepo: AdopterProfileRepository,
    petId: number
) {
    const profile = profileRepo.get();
    if (!profile) throw new MissingAdopterProfileError("Profile not saved");

    const pet = petsRepo.getById(petId);
    if (!pet) throw new PetNotFoundError("Pet not found");

    return evaluateMatch(profile, pet);
}
