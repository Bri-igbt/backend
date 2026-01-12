import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const userId = process.env.CREATOR_ID;

const movies = [
    {
        "title": "Inception",
        "overview": "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
        "releaseYear": 2010,
        "genre": ["Action", "Sci-Fi", "Thriller"],
        "runtime": 148,
        "posterUrl": "https://example.com/posters/inception.jpg",
        "createdBy": userId
    },
    {
        "title": "The Shawshank Redemption",
        "overview": "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
        "releaseYear": 1994,
        "genre": ["Drama"],
        "runtime": 142,
        "posterUrl": "https://example.com/posters/shawshank.jpg",
        "createdBy": userId
    },
    {
        "title": "The Dark Knight",
        "overview": "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
        "releaseYear": 2008,
        "genre": ["Action", "Crime", "Drama"],
        "runtime": 152,
        "posterUrl": "https://example.com/posters/dark_knight.jpg",
        "createdBy": userId
    },
    {
        "title": "Pulp Fiction",
        "overview": "The lives of two mob hitmen, a boxer, a gangster and his wife intertwine in four tales of violence and redemption.",
        "releaseYear": 1994,
        "genre": ["Crime", "Drama"],
        "runtime": 154,
        "posterUrl": "https://example.com/posters/pulp_fiction.jpg",
        "createdBy": userId
    },
    {
        "title": "Parasite",
        "overview": "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        "releaseYear": 2019,
        "genre": ["Comedy", "Drama", "Thriller"],
        "runtime": 132,
        "posterUrl": "https://example.com/posters/parasite.jpg",
        "createdBy": userId
    },
    {
        "title": "The Godfather",
        "overview": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        "releaseYear": 1972,
        "genre": ["Crime", "Drama"],
        "runtime": 175,
        "posterUrl": "https://example.com/posters/godfather.jpg",
        "createdBy": userId
    },
    {
        "title": "Spirited Away",
        "overview": "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.",
        "releaseYear": 2001,
        "genre": ["Animation", "Adventure", "Family"],
        "runtime": 125,
        "posterUrl": "https://example.com/posters/spirited_away.jpg",
        "createdBy": userId
    },
    {
        "title": "Interstellar",
        "overview": "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
        "releaseYear": 2014,
        "genre": ["Adventure", "Drama", "Sci-Fi"],
        "runtime": 169,
        "posterUrl": "https://example.com/posters/interstellar.jpg",
        "createdBy": userId
    },
    {
        "title": "The Matrix",
        "overview": "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
        "releaseYear": 1999,
        "genre": ["Action", "Sci-Fi"],
        "runtime": 136,
        "posterUrl": "https://example.com/posters/matrix.jpg",
        "createdBy": userId
    },
    {
        "title": "Forrest Gump",
        "overview": "The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate, and other historical events unfold through the perspective of an Alabama man with an IQ of 75.",
        "releaseYear": 1994,
        "genre": ["Drama", "Romance"],
        "runtime": 142,
        "posterUrl": "https://example.com/posters/forrest_gump.jpg",
        "createdBy": userId
    },
    {
        "title": "La La Land",
        "overview": "While navigating their careers in Los Angeles, a pianist and an actress fall in love while attempting to reconcile their aspirations for the future.",
        "releaseYear": 2016,
        "genre": ["Comedy", "Drama", "Music"],
        "runtime": 128,
        "posterUrl": "https://example.com/posters/la_la_land.jpg",
        "createdBy": userId
    },
    {
        "title": "The Lord of the Rings: The Fellowship of the Ring",
        "overview": "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth.",
        "releaseYear": 2001,
        "genre": ["Adventure", "Drama", "Fantasy"],
        "runtime": 178,
        "posterUrl": "https://example.com/posters/fellowship.jpg",
        "createdBy": userId
    },
    {
        "title": "Fight Club",
        "overview": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
        "releaseYear": 1999,
        "genre": ["Drama"],
        "runtime": 139,
        "posterUrl": "https://example.com/posters/fight_club.jpg",
        "createdBy": userId
    },
    {
        "title": "Avengers: Endgame",
        "overview": "After the devastating events of Infinity War, the Avengers assemble once more to reverse Thanos' actions and restore balance to the universe.",
        "releaseYear": 2019,
        "genre": ["Action", "Adventure", "Drama"],
        "runtime": 181,
        "posterUrl": "https://example.com/posters/endgame.jpg",
        "createdBy": userId
    },
    {
        "title": "The Silence of the Lambs",
        "overview": "A young F.B.I. cadet must receive the help of an incarcerated and manipulative cannibal killer to help catch another serial killer.",
        "releaseYear": 1991,
        "genre": ["Crime", "Drama", "Thriller"],
        "runtime": 118,
        "posterUrl": "https://example.com/posters/silence_lambs.jpg",
        "createdBy": userId
    },
    {
        "title": "The Social Network",
        "overview": "As Harvard student Mark Zuckerberg creates the social networking site that would become known as Facebook, he is sued by the twins who claimed he stole their idea.",
        "releaseYear": 2010,
        "genre": ["Biography", "Drama"],
        "runtime": 120,
        "posterUrl": "https://example.com/posters/social_network.jpg",
        "createdBy": userId
    },
    {
        "title": "Whiplash",
        "overview": "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
        "releaseYear": 2014,
        "genre": ["Drama", "Music"],
        "runtime": 106,
        "posterUrl": "https://example.com/posters/whiplash.jpg",
        "createdBy": userId
    },
    {
        "title": "Back to the Future",
        "overview": "Marty McFly, a 17-year-old high school student, is accidentally sent 30 years into the past in a time-traveling DeLorean invented by his close friend, the maverick scientist Doc Brown.",
        "releaseYear": 1985,
        "genre": ["Adventure", "Comedy", "Sci-Fi"],
        "runtime": 116,
        "posterUrl": "https://example.com/posters/back_to_future.jpg",
        "createdBy": userId
    },
    {
        "title": "Get Out",
        "overview": "A young African-American visits his white girlfriend's parents for the weekend, where his simmering uneasiness about their reception of him eventually reaches a boiling point.",
        "releaseYear": 2017,
        "genre": ["Horror", "Mystery", "Thriller"],
        "runtime": 104,
        "posterUrl": "https://example.com/posters/get_out.jpg",
        "createdBy": userId
    },
    {
        "title": "The Grand Budapest Hotel",
        "overview": "A writer encounters the owner of an aging high-class hotel, who tells him of his early years serving as a lobby boy in the hotel's glorious years under an exceptional concierge.",
        "releaseYear": 2014,
        "genre": ["Adventure", "Comedy", "Drama"],
        "runtime": 99,
        "posterUrl": "https://example.com/posters/grand_budapest.jpg",
        "createdBy": userId
    },
    {
        "title": "Goodfellas",
        "overview": "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.",
        "releaseYear": 1990,
        "genre": ["Biography", "Crime", "Drama"],
        "runtime": 146,
        "posterUrl": "https://example.com/posters/goodfellas.jpg",
        "createdBy": userId
    },
    {
        "title": "Dune",
        "overview": "Feature adaptation of Frank Herbert's science fiction novel about the son of a noble family entrusted with the protection of the most valuable asset and most vital element in the galaxy.",
        "releaseYear": 2021,
        "genre": ["Adventure", "Drama", "Sci-Fi"],
        "runtime": 155,
        "posterUrl": "https://example.com/posters/dune.jpg",
        "createdBy": userId
    },
    {
        "title": "No Country for Old Men",
        "overview": "Violence and mayhem ensue after a hunter stumbles upon a drug deal gone wrong and more than two million dollars in cash near the Rio Grande.",
        "releaseYear": 2007,
        "genre": ["Crime", "Drama", "Thriller"],
        "runtime": 122,
        "posterUrl": "https://example.com/posters/no_country.jpg",
        "createdBy": userId
    },
    {
        "title": "Everything Everywhere All at Once",
        "overview": "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.",
        "releaseYear": 2022,
        "genre": ["Action", "Adventure", "Comedy"],
        "runtime": 139,
        "posterUrl": "https://example.com/posters/everything_everywhere.jpg",
        "createdBy": userId
    },
    {
        "title": "The Departed",
        "overview": "An undercover cop and a mole in the police attempt to identify each other while infiltrating an Irish gang in South Boston.",
        "releaseYear": 2006,
        "genre": ["Crime", "Drama", "Thriller"],
        "runtime": 151,
        "posterUrl": "https://example.com/posters/departed.jpg",
        "createdBy": userId
    },
    {
        "title": "Mad Max: Fury Road",
        "overview": "In a post-apocalyptic wasteland, a woman rebels against a tyrannical ruler in search for her homeland with the aid of a group of female prisoners, a psychotic worshiper, and a drifter named Max.",
        "releaseYear": 2015,
        "genre": ["Action", "Adventure", "Sci-Fi"],
        "runtime": 120,
        "posterUrl": "https://example.com/posters/mad_max.jpg",
        "createdBy": userId
    },
    {
        "title": "Casablanca",
        "overview": "A cynical expatriate American cafe owner struggles to decide whether or not to help his former lover and her fugitive husband escape the Nazis in French Morocco.",
        "releaseYear": 1942,
        "genre": ["Drama", "Romance", "War"],
        "runtime": 102,
        "posterUrl": "https://example.com/posters/casablanca.jpg",
        "createdBy": userId
    },
    {
        "title": "Gladiator",
        "overview": "A former Roman General sets out to exact vengeance against the corrupt emperor who murdered his family and sent him into slavery.",
        "releaseYear": 2000,
        "genre": ["Action", "Adventure", "Drama"],
        "runtime": 155,
        "posterUrl": "https://example.com/posters/gladiator.jpg",
        "createdBy": userId
    },
    {
        "title": "The Green Mile",
        "overview": "The lives of guards on Death Row are affected by one of their charges: a black man accused of child murder and rape, yet who has a mysterious gift.",
        "releaseYear": 1999,
        "genre": ["Crime", "Drama", "Fantasy"],
        "runtime": 189,
        "posterUrl": "https://example.com/posters/green_mile.jpg",
        "createdBy": userId
    },
    {
        "title": "The Pianist",
        "overview": "A Polish Jewish musician struggles to survive the destruction of the Warsaw ghetto of World War II.",
        "releaseYear": 2002,
        "genre": ["Biography", "Drama", "Music"],
        "runtime": 150,
        "posterUrl": "https://example.com/posters/pianist.jpg",
        "createdBy": userId
    },
    {
        "title": "Coco",
        "overview": "Aspiring musician Miguel, confronted with his family's ancestral ban on music, enters the Land of the Dead to find his great-great-grandfather, a legendary singer.",
        "releaseYear": 2017,
        "genre": ["Animation", "Adventure", "Family"],
        "runtime": 105,
        "posterUrl": "https://example.com/posters/coco.jpg",
        "createdBy": userId
    }
];

const main = async () => {
    console.log('Seeding Movies');
    
    for (const movie of movies) {
        await prisma.movie.create({
            data: movie
        });
        console.log(`Created movie: ${movie.title} `);
    }

    console.log('Seeding completed!');
}

main().catch((e) => {
    console.error(e);
    process.exit(1);
}).finally(async () => {
    await prisma.$disconnect();
});