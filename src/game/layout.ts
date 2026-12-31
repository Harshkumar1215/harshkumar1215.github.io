import type { SectionId } from "../data/portfolio";

export type WallSide = "north" | "south" | "east" | "west";

export interface Opening {
  side: WallSide;
  offset: number;
}

export interface RoomLayout {
  id: string;
  sectionId: SectionId | null;
  name: string;
  x: number;
  z: number;
  width: number;
  depth: number;
  openings: Opening[];
  kind:
    | "lobby"
    | "corridor"
    | "bio"
    | "education"
    | "experience"
    | "skills"
    | "projects-lobby"
    | "project"
    | "contact";
}

export interface DoorLayout {
  id: string;
  label: string;
  targetRoom: string;
  sectionId: SectionId;
  x: number;
  z: number;
  rotation: number;
  width: number;
  height: number;
}

export const roomLayouts: RoomLayout[] = [
  {
    id: "welcome",
    sectionId: "welcome",
    name: "Reception Lobby",
    x: 0,
    z: 0,
    width: 14,
    depth: 14,
    openings: [
      { side: "north", offset: 0 },
      { side: "south", offset: 0 },
      { side: "west", offset: 0 },
    ],
    kind: "lobby",
  },
  {
    id: "contact",
    sectionId: "contact",
    name: "Professional Contact Lounge",
    x: -11,
    z: 0,
    width: 8,
    depth: 10,
    openings: [{ side: "east", offset: 0 }],
    kind: "contact",
  },
  {
    id: "corridor",
    sectionId: null,
    name: "Central Corridor",
    x: 0,
    z: -16,
    width: 4.4,
    depth: 18,
    openings: [
      { side: "south", offset: 0 },
      { side: "north", offset: 0 },
      { side: "west", offset: 5 },
      { side: "west", offset: -4 },
      { side: "east", offset: 5 },
      { side: "east", offset: -4 },
    ],
    kind: "corridor",
  },
  {
    id: "about",
    sectionId: "about",
    name: "Biography Room",
    x: -6.4,
    z: -11,
    width: 8.4,
    depth: 8,
    openings: [{ side: "east", offset: 0 }],
    kind: "bio",
  },
  {
    id: "education",
    sectionId: "education",
    name: "Academic Exhibition",
    x: 6.4,
    z: -11,
    width: 8.4,
    depth: 8,
    openings: [{ side: "west", offset: 0 }],
    kind: "education",
  },
  {
    id: "experience",
    sectionId: "experience",
    name: "Professional Workstations",
    x: -6.4,
    z: -20,
    width: 8.4,
    depth: 8,
    openings: [{ side: "east", offset: 0 }],
    kind: "experience",
  },
  {
    id: "skills",
    sectionId: "skills",
    name: "Technology Laboratory",
    x: 6.4,
    z: -20,
    width: 8.4,
    depth: 8,
    openings: [{ side: "west", offset: 0 }],
    kind: "skills",
  },
  {
    id: "projects-lobby",
    sectionId: "projects",
    name: "Projects Selection Lobby",
    x: 0,
    z: -29,
    width: 20,
    depth: 8,
    openings: [
      { side: "north", offset: 0 },
      { side: "south", offset: -6.67 },
      { side: "south", offset: 0 },
      { side: "south", offset: 6.67 },
    ],
    kind: "projects-lobby",
  },
  {
    id: "project-reget",
    sectionId: "projects",
    name: "Project Room 01 · ReGet",
    x: -6.67,
    z: -39,
    width: 6.66,
    depth: 12,
    openings: [{ side: "north", offset: 0 }],
    kind: "project",
  },
  {
    id: "project-vision",
    sectionId: "projects",
    name: "Project Room 02 · Vision Class",
    x: 0,
    z: -39,
    width: 6.66,
    depth: 12,
    openings: [{ side: "north", offset: 0 }],
    kind: "project",
  },
  {
    id: "project-agc",
    sectionId: "projects",
    name: "Project Room 03 · AGC 3D Game",
    x: 6.67,
    z: -39,
    width: 6.66,
    depth: 12,
    openings: [{ side: "north", offset: 0 }],
    kind: "project",
  },
];

export const doorLayouts: DoorLayout[] = [
  {
    id: "main-entrance",
    label: "MAIN ENTRANCE · WELCOME",
    targetRoom: "welcome",
    sectionId: "welcome",
    x: 0,
    z: 7,
    rotation: 0,
    width: 2,
    height: 2.45,
  },
  {
    id: "welcome-corridor",
    label: "CENTRAL CORRIDOR",
    targetRoom: "corridor",
    sectionId: "welcome",
    x: 0,
    z: -7,
    rotation: 0,
    width: 2,
    height: 2.45,
  },
  {
    id: "welcome-contact",
    label: "CONTACT & CV",
    targetRoom: "contact",
    sectionId: "contact",
    x: -7,
    z: 0,
    rotation: Math.PI / 2,
    width: 1.8,
    height: 2.45,
  },
  {
    id: "corridor-about",
    label: "ABOUT",
    targetRoom: "about",
    sectionId: "about",
    x: -2.2,
    z: -11,
    rotation: Math.PI / 2,
    width: 1.8,
    height: 2.45,
  },
  {
    id: "corridor-education",
    label: "EDUCATION",
    targetRoom: "education",
    sectionId: "education",
    x: 2.2,
    z: -11,
    rotation: Math.PI / 2,
    width: 1.8,
    height: 2.45,
  },
  {
    id: "corridor-experience",
    label: "EXPERIENCE",
    targetRoom: "experience",
    sectionId: "experience",
    x: -2.2,
    z: -20,
    rotation: Math.PI / 2,
    width: 1.8,
    height: 2.45,
  },
  {
    id: "corridor-skills",
    label: "SKILLS",
    targetRoom: "skills",
    sectionId: "skills",
    x: 2.2,
    z: -20,
    rotation: Math.PI / 2,
    width: 1.8,
    height: 2.45,
  },
  {
    id: "corridor-projects",
    label: "PROJECTS · EXHIBITION WING",
    targetRoom: "projects-lobby",
    sectionId: "projects",
    x: 0,
    z: -25,
    rotation: 0,
    width: 2.2,
    height: 2.5,
  },
  {
    id: "projects-reget",
    label: "PROJECT ROOM 01 · REGET",
    targetRoom: "project-reget",
    sectionId: "projects",
    x: -6.67,
    z: -33,
    rotation: 0,
    width: 1.7,
    height: 2.4,
  },
  {
    id: "projects-vision",
    label: "PROJECT ROOM 02 · VISION CLASS",
    targetRoom: "project-vision",
    sectionId: "projects",
    x: 0,
    z: -33,
    rotation: 0,
    width: 1.7,
    height: 2.4,
  },
  {
    id: "projects-agc",
    label: "PROJECT ROOM 03 · AGC 3D GAME",
    targetRoom: "project-agc",
    sectionId: "projects",
    x: 6.67,
    z: -33,
    rotation: 0,
    width: 1.7,
    height: 2.4,
  },
];

export const isInsideRoom = (
  x: number,
  z: number,
  room: RoomLayout,
  padding = 0,
) =>
  Math.abs(x - room.x) <= room.width / 2 + padding &&
  Math.abs(z - room.z) <= room.depth / 2 + padding;

export const sectionRoomById = (id: string) =>
  roomLayouts.find((room) => room.id === id);
