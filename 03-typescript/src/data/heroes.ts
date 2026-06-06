export interface Hero {
    id: number;
    name: string;
    owner: string;
}

export const heroes: Hero[] = [
    {
        id: 1,
        name: "Wolwerine",
        owner: "Marvel",
    },
    {
        id: 2,
        name: "Spider-Man",
        owner: "Marvel",
    },
    {
        id: 3,
        name: "Batman",
        owner: "DC",
    },
];
