import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const PASSWORD_HASH =
  "$2a$10$N9qo8uLOickgx2ZMRZoMy.Mqj2vLKjO9pRn1K5Rq1aLlwz5h0x1Oy";

const categories = [
  { id: "cat-zellige", name: "Zellige" },
  { id: "cat-platre", name: "Plâtre sculpté" },
  { id: "cat-menuiserie", name: "Menuiserie bois" },
  { id: "cat-ferronnerie", name: "Ferronnerie d'art" },
  { id: "cat-tadelakt", name: "Tadelakt" },
  { id: "cat-peinture", name: "Peinture traditionnelle" },
];

// 5 réalisations par métier (index 0 à 4)
const workPhotos: Record<string, string[]> = {
  Zellige: [
    "https://images.unsplash.com/photo-1598368195835-4f3b4b4c5ff0?w=800",
    "https://images.unsplash.com/photo-1581089781785-641a9a1a0c4?w=800",
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
    "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    "https://images.unsplash.com/photo-1581578731548-9f9c1a0f5c2b?w=800",
  ],
  "Plâtre sculpté": [
    "https://images.unsplash.com/photo-1581089781785-641a9a1a0c4?w=800",
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
  ],
  "Menuiserie bois": [
    "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
    "https://images.unsplash.com/photo-1581578731548-9f9c1a0f5c2b?w=800",
    "https://images.unsplash.com/photo-1598368195835-4f3b4b4c5ff0?w=800",
  ],
  "Ferronnerie d'art": [
    "https://images.unsplash.com/photo-1581578731548-9f9c1a0f5c2b?w=800",
    "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
    "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
    "https://images.unsplash.com/photo-1598368195835-4f3b4b4c5ff0?w=800",
  ],
  Tadelakt: [
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
    "https://images.unsplash.com/photo-1581089781785-641a9a1a0c4?w=800",
    "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
    "https://images.unsplash.com/photo-1581578731548-9f9c1a0f5c2b?w=800",
  ],
  "Peinture traditionnelle": [
    "https://images.unsplash.com/photo-1562259929-b4e1fd3aef09?w=800",
    "https://images.unsplash.com/photo-1578895101408-1a36b834405b?w=800",
    "https://images.unsplash.com/photo-1581089781785-641a9a1a0c4?w=800",
    "https://images.unsplash.com/photo-1544033527-7e3b3ba8c5b2?w=800",
    "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800",
  ],
};

function makeArtisan(
  email: string,
  firstName: string,
  lastName: string,
  phone: string,
  companyName: string,
  description: string,
  yearsExperience: number,
  avatarId: number,
  catName: string,
  cities: string[],
  lat: number,
  lng: number,
  avgRating: number,
  totalReviews: number,
  workPhotoIndex: number
) {
  return {
    email,
    firstName,
    lastName,
    phone,
    role: "artisan" as const,
    companyName,
    description,
    yearsExperience,
    avatarUrl: `https://randomuser.me/api/portraits/${
      avatarId >= 60 ? "women" : "men"
    }/${avatarId % 60}.jpg`,
    categories: [catName],
    cities,
    lat,
    lng,
    isVerified: true,
    avgRating,
    totalReviews,
    documents: [
      {
        type: "work_photo",
        fileUrl: workPhotos[catName]?.[workPhotoIndex] ?? workPhotos[catName]?.[0],
      },
    ],
  };
}

// ==================== ARTISANS ====================
const artisans = [
  // Zellige (5)
  makeArtisan(
    "ahmed.alami@example.com",
    "Ahmed",
    "El Alami",
    "+212 612 111 001",
    "Zellige Alami",
    "Maâlem zelligeur depuis 25 ans, spécialisé dans les motifs géométriques traditionnels marocains pour riads et palais. Héritier d'un savoir-faire ancestral.",
    25,
    1,
    "Zellige",
    ["Fès", "Meknès"],
    34.0181,
    -5.0078,
    4.9,
    42,
    0
  ),
  makeArtisan(
    "hassan.idrissi@example.com",
    "Hassan",
    "Idrissi",
    "+212 612 111 002",
    "Zellige Idrissi",
    "Artisan zelligeur formé à Fès, je crée des compositions complexes en céramique émaillée. Maîtrise des formes géométriques traditionnelles du zellige marocain.",
    28,
    2,
    "Zellige",
    ["Fès", "Rabat"],
    34.0331,
    -5.0003,
    5.0,
    67,
    1
  ),
  makeArtisan(
    "karim.zouhair@example.com",
    "Karim",
    "Zouhair",
    "+212 612 111 003",
    "Zellige Zouhair",
    "Jeune maâlem passionné par le zellige, je modernise les motifs classiques tout en respectant les techniques ancestrales. Spécialiste des fontaines et des sols.",
    20,
    3,
    "Zellige",
    ["Marrakech"],
    31.6295,
    -7.9811,
    4.8,
    38,
    2
  ),
  makeArtisan(
    "youssef.elfassi@example.com",
    "Youssef",
    "El Fassi",
    "+212 612 111 004",
    "Zellige El Fassi",
    "Maître artisan du zellige andalou, je restaure les anciens palais et crée des œuvres contemporaines inspirées des traditions du nord du Maroc.",
    15,
    4,
    "Zellige",
    ["Tanger", "Tétouan"],
    35.7595,
    -5.834,
    4.7,
    28,
    3
  ),
  makeArtisan(
    "omar.benkirane@example.com",
    "Omar",
    "Benkirane",
    "+212 612 111 005",
    "Zellige Benkirane",
    "Zelligeur polyvalent avec 22 ans d'expérience, je maîtrise les motifs fassis, rabatis et marrakchis. Travail sur mesure pour villas de luxe.",
    22,
    5,
    "Zellige",
    ["Casablanca", "Rabat"],
    33.5899,
    -7.6033,
    4.9,
    51,
    4
  ),

  // Plâtre sculpté (5)
  makeArtisan(
    "fatima.benhassoun@example.com",
    "Fatima",
    "Benhassoun",
    "+212 612 111 006",
    "Plâtre Benhassoun",
    "Sculptrice sur plâtre et stuc, je réalise des plafonds ornés, des frises et des niches aux motifs floraux. Spécialiste du plâtre sculpté de Tanger.",
    20,
    61,
    "Plâtre sculpté",
    ["Tanger", "Tétouan"],
    35.5784,
    -5.3684,
    4.8,
    33,
    0
  ),
  makeArtisan(
    "amina.lahbabi@example.com",
    "Amina",
    "Lahbabi",
    "+212 612 111 007",
    "Plâtre Lahbabi",
    "Artisane en plâtre sculpté, je perpétue l'art des plafonds à caissons et des décors muraux andalous. Formation traditionnelle à Marrakech.",
    18,
    62,
    "Plâtre sculpté",
    ["Marrakech", "Agadir"],
    30.4278,
    -9.5981,
    4.6,
    24,
    1
  ),
  makeArtisan(
    "rachid.elamrani@example.com",
    "Rachid",
    "El Amrani",
    "+212 612 111 008",
    "Plâtre El Amrani",
    "Maâlem expérimenté avec 30 ans de savoir-faire dans le plâtre sculpté. Mes réalisations ornent les plus beaux riads de Fès.",
    30,
    6,
    "Plâtre sculpté",
    ["Fès", "Meknès"],
    33.895,
    -5.5547,
    4.9,
    55,
    2
  ),
  makeArtisan(
    "said.bennani@example.com",
    "Saïd",
    "Bennani",
    "+212 612 111 009",
    "Plâtre Bennani",
    "Plâtrier sculpteur spécialisé dans les décors orientaux et les calligraphies en relief sur stuc. Expérience dans les riads et les hôtels-boutiques.",
    12,
    7,
    "Plâtre sculpté",
    ["Rabat", "Salé"],
    34.0209,
    -6.8416,
    4.7,
    29,
    3
  ),
  makeArtisan(
    "latifa.moussaoui@example.com",
    "Latifa",
    "Moussaoui",
    "+212 612 111 010",
    "Plâtre Moussaoui",
    "Artisane en décors de plâtre traditionnel, je crée des rosaces, des frises et des niches illuminées. Héritière d'une tradition familiale.",
    24,
    63,
    "Plâtre sculpté",
    ["Casablanca", "Mohammédia"],
    33.5731,
    -7.5898,
    4.8,
    41,
    4
  ),

  // Menuiserie bois (5)
  makeArtisan(
    "omar.tazi@example.com",
    "Omar",
    "Tazi",
    "+212 612 111 011",
    "Menuiserie Tazi",
    "Menuisier d'art spécialisé dans les portes sculptées en cèdre, les plafonds berchma et les moucharabieh. 20 ans d'expérience dans les riads de Fès.",
    20,
    8,
    "Menuiserie bois",
    ["Fès", "Rabat"],
    34.0331,
    -5.0003,
    4.9,
    51,
    0
  ),
  makeArtisan(
    "mustapha.cherkaoui@example.com",
    "Mustapha",
    "Cherkaoui",
    "+212 612 111 012",
    "Menuiserie Cherkaoui",
    "Ébéniste marocain spécialisé dans les salons marocains, les portes anciennes restaurées et les coffres sculptés en cèdre de l'Atlas.",
    30,
    9,
    "Menuiserie bois",
    ["Casablanca", "Tanger"],
    33.7064,
    -7.385,
    4.9,
    55,
    1
  ),
  makeArtisan(
    "brahim.lahlou@example.com",
    "Brahim",
    "Lahlou",
    "+212 612 111 013",
    "Menuiserie Lahlou",
    "Artisan menuisier travaillant le thuya de Essaouira et le cèdre de l'Atlas. Je réalise des meubles traditionnels et des portes sculptées sur mesure.",
    17,
    10,
    "Menuiserie bois",
    ["Essaouira", "Agadir"],
    31.5085,
    -9.7595,
    4.7,
    32,
    2
  ),
  makeArtisan(
    "hakim.filali@example.com",
    "Hakim",
    "Filali",
    "+212 612 111 014",
    "Menuiserie Filali",
    "Menuisier passionné par les techniques traditionnelles de l'assemblage en bois sans clous. Spécialiste des moucharabieh et des paravents.",
    14,
    11,
    "Menuiserie bois",
    ["Marrakech", "Casablanca"],
    33.5899,
    -7.6033,
    4.8,
    36,
    3
  ),
  makeArtisan(
    "nadia.bensouda@example.com",
    "Nadia",
    "Bensouda",
    "+212 612 111 015",
    "Menuiserie Bensouda",
    "Artisane menuisière, je conçois des meubles marocains contemporains inspirés des motifs traditionnels. Travail du bois avec passion et précision.",
    22,
    64,
    "Menuiserie bois",
    ["Rabat", "Meknès"],
    34.261,
    -6.5802,
    4.9,
    43,
    4
  ),

  // Ferronnerie d'art (5)
  makeArtisan(
    "brahim.chaoui@example.com",
    "Brahim",
    "Chaoui",
    "+212 612 111 016",
    "Ferronnerie Chaoui",
    "Ferronnier d'art créant portes, grilles, balcons et luminaires en fer forgé aux motifs arabesques. Chaque pièce est forgée à la main à Casablanca.",
    16,
    12,
    "Ferronnerie d'art",
    ["Casablanca", "Mohammédia"],
    33.5731,
    -7.5898,
    4.7,
    28,
    0
  ),
  makeArtisan(
    "latifa.mansouri@example.com",
    "Latifa",
    "Mansouri",
    "+212 612 111 017",
    "Ferronnerie Mansouri",
    "Ferronnière d'art créant des lampes, lanternes et accessoires en fer forgé aux motifs andalous. Tradition marocaine et design contemporain.",
    12,
    65,
    "Ferronnerie d'art",
    ["Rabat", "Salé"],
    34.261,
    -6.5802,
    4.8,
    31,
    1
  ),
  makeArtisan(
    "abdelhak.raji@example.com",
    "Abdelhak",
    "Raji",
    "+212 612 111 018",
    "Ferronnerie Raji",
    "Maître ferronnier avec 26 ans d'expérience, je crée des portes monumentales, des rampes d'escalier et des pergolas en fer forgé ciselé.",
    26,
    13,
    "Ferronnerie d'art",
    ["Marrakech", "Fès"],
    31.6295,
    -7.9811,
    4.9,
    48,
    2
  ),
  makeArtisan(
    "soumaya.ouakrim@example.com",
    "Soumaya",
    "Ouakrim",
    "+212 612 111 019",
    "Ferronnerie Ouakrim",
    "Artisane ferronnière, je dessine et forge des créations uniques alliant l'art islamique et les formes modernes. Atelier à Tanger.",
    19,
    66,
    "Ferronnerie d'art",
    ["Tanger", "Tétouan"],
    35.7595,
    -5.834,
    4.8,
    35,
    3
  ),
  makeArtisan(
    "mehdi.elomari@example.com",
    "Mehdi",
    "El Omari",
    "+212 612 111 020",
    "Ferronnerie El Omari",
    "Ferronnier spécialisé dans les lanternes marocaines et les lustres en fer forgé patiné. Chaque création est unique et fabriquée à la main.",
    21,
    14,
    "Ferronnerie d'art",
    ["Agadir", "Essaouira"],
    30.4278,
    -9.5981,
    4.9,
    44,
    4
  ),

  // Tadelakt (5)
  makeArtisan(
    "khadija.ouazzani@example.com",
    "Khadija",
    "Ouazzani",
    "+212 612 111 021",
    "Tadelakt Ouazzani",
    "Experte en tadelakt authentique, je réalise des finitions murales imperméables aux nuances chaudes pour hammams et salles de bain.",
    18,
    67,
    "Tadelakt",
    ["Marrakech", "Essaouira"],
    31.6295,
    -7.9811,
    4.8,
    35,
    0
  ),
  makeArtisan(
    "samira.daoudi@example.com",
    "Samira",
    "Daoudi",
    "+212 612 111 022",
    "Tadelakt Daoudi",
    "Artisane tadelakteuse, je perpétue la technique ancestrale du lissage à la pierre d'olivier. Spécialiste des hammams et salles de bain de luxe.",
    15,
    68,
    "Tadelakt",
    ["Marrakech", "Agadir"],
    30.4278,
    -9.5981,
    4.7,
    29,
    1
  ),
  makeArtisan(
    "jalila.bennani@example.com",
    "Jalila",
    "Bennani",
    "+212 612 111 023",
    "Tadelakt Bennani",
    "Maître-artisane en tadelakt, je crée des surfaces lisses et hydrofuges aux couleurs terre de Sienne et ocre. Expérience dans les riads restaurés.",
    23,
    69,
    "Tadelakt",
    ["Fès", "Meknès"],
    34.0181,
    -5.0078,
    4.9,
    52,
    2
  ),
  makeArtisan(
    "reda.fassi@example.com",
    "Reda",
    "Fassi",
    "+212 612 111 024",
    "Tadelakt Fassi",
    "Tadelakteur formé à Marrakech, je maîtrise les pigments naturels et les techniques de polissage traditionnel. Travaux d'intérieur et d'extérieur.",
    27,
    15,
    "Tadelakt",
    ["Casablanca", "Rabat"],
    33.5899,
    -7.6033,
    5.0,
    61,
    3
  ),
  makeArtisan(
    "ilyas.loukrissi@example.com",
    "Ilyas",
    "Loukrissi",
    "+212 612 111 025",
    "Tadelakt Loukrissi",
    "Jeune maâlem en tadelakt, j'apporte une touche contemporaine à cette technique millénaire. Spécialiste des salles de bain modernes.",
    10,
    16,
    "Tadelakt",
    ["Tanger", "Tétouan"],
    35.5784,
    -5.3684,
    4.6,
    22,
    4
  ),

  // Peinture traditionnelle (5)
  makeArtisan(
    "youssef.berrada@example.com",
    "Youssef",
    "Berrada",
    "+212 612 111 026",
    "Peinture Berrada",
    "Peintre en décor traditionnel marocain, je réalise des motifs floraux, arabesques et calligraphies sur bois, plâtre et toile.",
    14,
    17,
    "Peinture traditionnelle",
    ["Marrakech", "Casablanca"],
    31.5085,
    -9.7595,
    4.6,
    24,
    0
  ),
  makeArtisan(
    "hiba.filali@example.com",
    "Hiba",
    "Filali",
    "+212 612 111 027",
    "Peinture Filali",
    "Artisane peintre spécialisée dans les motifs zénètes et les décors floraux des riads. Couleurs naturelles et techniques traditionnelles.",
    16,
    70,
    "Peinture traditionnelle",
    ["Fès", "Meknès"],
    34.0331,
    -5.0003,
    4.8,
    37,
    1
  ),
  makeArtisan(
    "anass.elalami@example.com",
    "Anass",
    "El Alami",
    "+212 612 111 028",
    "Peinture El Alami",
    "Peintre décorateur avec 20 ans d'expérience dans les décors andalous et les plafonds peints. Maîtrise des pigments naturels et des dorures.",
    20,
    18,
    "Peinture traditionnelle",
    ["Rabat", "Salé"],
    34.261,
    -6.5802,
    4.9,
    46,
    2
  ),
  makeArtisan(
    "salma.harouch@example.com",
    "Salma",
    "Harouch",
    "+212 612 111 029",
    "Peinture Harouch",
    "Peintre traditionnelle marocaine, je restaure les anciennes peintures murales et crée des œuvres contemporaines inspirées du patrimoine.",
    19,
    71,
    "Peinture traditionnelle",
    ["Tanger", "Tétouan"],
    35.7595,
    -5.834,
    4.7,
    33,
    3
  ),
  makeArtisan(
    "driss.azoulay@example.com",
    "Driss",
    "Azoulay",
    "+212 612 111 030",
    "Peinture Azoulay",
    "Maâlem peintre en henna et décor mural, je crée des motifs complexes inspirés de l'art berbère et arabo-andalou. Décors sur mesure.",
    25,
    19,
    "Peinture traditionnelle",
    ["Agadir", "Essaouira"],
    30.4278,
    -9.5981,
    4.9,
    49,
    4
  ),
];

async function main() {
  console.log("Start seeding...");

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { id: cat.id },
      update: {},
      create: cat,
    });
  }
  console.log(`Created ${categories.length} categories`);

  for (const a of artisans) {
    const user = await prisma.user.create({
      data: {
        email: a.email,
        passwordHash: PASSWORD_HASH,
        role: a.role,
        firstName: a.firstName,
        lastName: a.lastName,
        phone: a.phone,
        avatarUrl: a.avatarUrl,
      },
    });

    const artisan = await prisma.artisan.create({
      data: {
        userId: user.id,
        companyName: a.companyName,
        description: a.description,
        yearsExperience: a.yearsExperience,
        isVerified: a.isVerified,
        verifiedAt: new Date(),
        avgRating: a.avgRating,
        totalReviews: a.totalReviews,
      },
    });

    for (const catName of a.categories) {
      const cat = await prisma.category.findUnique({ where: { name: catName } });
      if (cat) {
        await prisma.artisanCategory.create({
          data: {
            artisanId: artisan.userId,
            categoryId: cat.id,
          },
        });
      }
    }

    for (const city of a.cities) {
      await prisma.interventionZone.create({
        data: {
          artisanId: artisan.userId,
          city,
          latitude: a.lat + (Math.random() - 0.5) * 0.1,
          longitude: a.lng + (Math.random() - 0.5) * 0.1,
          radiusKm: 50,
        },
      });
    }

    for (const doc of a.documents) {
      await prisma.document.create({
        data: {
          userId: user.id,
          type: doc.type,
          fileUrl: doc.fileUrl,
          isValidated: true,
        },
      });
    }

    console.log(`Created artisan: ${a.firstName} ${a.lastName}`);
  }

  console.log("Seeding finished. Total artisans:", artisans.length);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });