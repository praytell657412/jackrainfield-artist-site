export interface Artwork {
    id: number;
    title: string;
    dimensions: string;
    imageSrc: string;
    price: string;
    description: string;
    year: number;
    medium: string;
}

export const artworks: Artwork[] = [
    {
        id: 1,
        title: "Azure Dreams",
        dimensions: "24x36 in",
        imageSrc: "/painting_1_straight.png",
        price: "$1,200",
        year: 2024,
        medium: "Oil on Canvas",
        description: "A vibrant exploration of color and texture, capturing the ethereal movement of dreams. Heavy impasto techniques create a tactile surface that changes with the light."
    },
    {
        id: 2,
        title: "Silence in Ink",
        dimensions: "18x24 in",
        imageSrc: "/painting_2_straight.png",
        price: "$850",
        year: 2024,
        medium: "Acrylic and Ink on Canvas",
        description: "A study in minimalism and contrast. Bold black strokes dance across a pristine white background, representing the power of silence in a chaotic world."
    },
    {
        id: 3,
        title: "Golden Horizon",
        dimensions: "30x40 in",
        imageSrc: "/painting_1_straight.png",
        price: "$2,100",
        year: 2023,
        medium: "Oil on Canvas",
        description: "Inspired by the fleeting moments of sunset where the sky meets the sea. Gold leaf accents catch the light, bringing warmth to any room."
    },
    {
        id: 4,
        title: "Urban Rhythms",
        dimensions: "24x24 in",
        imageSrc: "/painting_2_straight.png",
        price: "$900",
        year: 2024,
        medium: "Mixed Media",
        description: "Capturing the frenetic energy of city life through abstract forms and sharp lines."
    },
    {
        id: 5,
        title: "Midnight Soliloquy",
        dimensions: "12x12 in",
        imageSrc: "/painting_2_straight.png",
        price: "$400",
        year: 2024,
        medium: "Ink on Paper",
        description: "An intimate piece reflecting late-night thoughts and introspections."
    },
    {
        id: 6,
        title: "Crimson Tide",
        dimensions: "36x48 in",
        imageSrc: "/painting_1_straight.png",
        price: "$3,500",
        year: 2023,
        medium: "Oil on Canvas",
        description: "A large-scale work evoking the raw power of nature and the ocean."
    },
];
