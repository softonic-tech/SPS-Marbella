import type { ServiceKey } from './i18n/types';

export type ProjectKind = 'newBuild' | 'basement' | 'extension' | 'renovation';
export type ProjectStage = 'before' | 'during' | 'after' | 'photos';

export type ProjectMedia = {
  src: string;
  stage: ProjectStage;
  kind: 'image' | 'video';
};

export type ClientProject = {
  id: string;
  name: string;
  kind: ProjectKind;
  category: ServiceKey;
  cover: string;
  media: readonly ProjectMedia[];
};

/** Preferred projects carousel order; remaining projects follow as defined below. */
const PROJECT_ORDER = ['los-arqueros', 'la-resina', 'nonnas'] as const;

/** Client reference projects. Served from public/Reference; homepage imagery is separate. */
const PROJECTS_UNORDERED: readonly ClientProject[] = [
  {
    "id": "danderyd",
    "name": "Danderyd",
    "kind": "newBuild",
    "category": "construction",
    "cover": "/Reference/Danderyd, new build/IMG_6777 - stor.jpeg",
    "media": [
      {
        "src": "/Reference/Danderyd, new build/IMG_3223 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_3250 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_3258 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5755 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5803 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5836 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5905 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5914 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_5928 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_6777 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_8353 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Danderyd, new build/IMG_8355 - stor.jpeg",
        "stage": "photos",
        "kind": "image"
      }
    ]
  },
  {
    "id": "la-resina",
    "name": "La Resina",
    "kind": "basement",
    "category": "interiors",
    "cover": "/Reference/La resina, basement renovation/After/AI-cinema.jpeg",
    "media": [
      {
        "src": "/Reference/La resina, basement renovation/Before/D228D731-FC4E-48AB-945B-E22A2D2A96E8 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5182 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5184 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5187 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5338 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5339 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_5341 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_6044 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/Before/IMG_6148 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/After/AI-bedroom.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/After/AI-bathroom.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/After/AI-bar.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/After/AI-cinema.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/La resina, basement renovation/After/wine-display-wall.jpeg",
        "stage": "after",
        "kind": "image"
      }
    ]
  },
  {
    "id": "los-arqueros",
    "name": "Los Arqueros",
    "kind": "extension",
    "category": "construction",
    "cover": "/Reference/Los-Arqueros-photos/Los-Arqueros-01.jpg",
    "media": [
      {
        "src": "/Reference/Los Arqueros, extension & renovation/Before/IMG_4684 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/Before/IMG_4688 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/Before/IMG_5312 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/Before/IMG_6743 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/5599DD32-CD56-4E14-B4F6-3A8A0676DAEF - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/68385551-c08f-4ea2-86ba-4cec2495dd17 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_0198.MOV",
        "stage": "during",
        "kind": "video"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_6950 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_8584 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_8632 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_9792 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_9794 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los Arqueros, extension & renovation/During/IMG_9795 - stor.jpeg",
        "stage": "during",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-01.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-02.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-03.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-04.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-05.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-06.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-07.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-08.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-09.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-10.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-11.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-12.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-13.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-14.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-15.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-16.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-17.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-18.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-19.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-20.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-21.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-22.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-23.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-24.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-25.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-26.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-27.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-28.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-29.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-30.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-31.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-32.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-33.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-34.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-35.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-36.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-37.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-38.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-39.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-40.jpg",
        "stage": "photos",
        "kind": "image"
      },
      {
        "src": "/Reference/Los-Arqueros-photos/Los-Arqueros-41.webp",
        "stage": "photos",
        "kind": "image"
      }
    ]
  },
  {
    "id": "nonnas",
    "name": "Nonna's",
    "kind": "renovation",
    "category": "interiors",
    "cover": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1442 - stor.jpeg",
    "media": [
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1438 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1440 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1441 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1442 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1443 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1444 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1445 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1446 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1447 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1448 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1449 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1451 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1452 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1453 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1454 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/After/IMG_1455 - stor.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/Before/IMG_8920 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Nonna┬┤s resturant, renovation/Before/IMG_8921 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      }
    ]
  },
  {
    "id": "spanga",
    "name": "Spånga",
    "kind": "extension",
    "category": "construction",
    "cover": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5005.jpeg",
    "media": [
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/Before/IMG_2717 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/Before/IMG_2865 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/Before/IMG_3030 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/Before/IMG_3274 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/Before/IMG_3524 - stor.jpeg",
        "stage": "before",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5002.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5005.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5036.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5037.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5038.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5039.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5040.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5041.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5042.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5043.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5044.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_5053.jpeg",
        "stage": "after",
        "kind": "image"
      },
      {
        "src": "/Reference/Spa╠ènga, extension & renovation/After/IMG_7735.jpeg",
        "stage": "after",
        "kind": "image"
      }
    ]
  }
];

export const CLIENT_PROJECTS: readonly ClientProject[] = [
  ...PROJECT_ORDER.map((id) => PROJECTS_UNORDERED.find((project) => project.id === id)!),
  ...PROJECTS_UNORDERED.filter((project) => !(PROJECT_ORDER as readonly string[]).includes(project.id)),
];
