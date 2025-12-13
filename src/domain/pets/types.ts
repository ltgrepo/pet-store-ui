export type PetType = "dog" | "cat" | "bird" | "other";
export type PetStatus = "available" | "adopted";

export interface Pet {
    id: number;
    name: string;
    type: PetType;
    age: number;
    status: PetStatus;
}