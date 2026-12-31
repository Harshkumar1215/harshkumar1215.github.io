import { create } from "zustand";
import type { SectionId } from "../data/portfolio";

export interface PlayerPosition {
  x: number;
  y: number;
  z: number;
}

interface GameSettings {
  lookSensitivity: number;
  showHints: boolean;
  soundEnabled: boolean;
}

interface GameState {
  activeSection: SectionId;
  activeRoomId: string;
  activeRoomName: string;
  nearbyDoorId: string | null;
  openDoors: Record<string, boolean>;
  playerPosition: PlayerPosition;
  cameraYaw: number;
  cameraPitch: number;
  waypointRoomId: string | null;
  selectedSkill: string | null;
  settings: GameSettings;
  gameStarted: boolean;
  mapVisible: boolean;
  helpVisible: boolean;
  setActiveRoom: (room: {
    id: string;
    name: string;
    sectionId: SectionId | null;
  }) => void;
  setNearbyDoor: (id: string | null) => void;
  setDoorOpen: (id: string, open: boolean) => void;
  setPlayerPosition: (position: PlayerPosition) => void;
  setCamera: (yaw: number, pitch: number) => void;
  setWaypoint: (roomId: string | null) => void;
  setSelectedSkill: (skill: string | null) => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  setGameStarted: (started: boolean) => void;
  setMapVisible: (visible: boolean) => void;
  setHelpVisible: (visible: boolean) => void;
}

export const useGameStore = create<GameState>((set) => ({
  activeSection: "welcome",
  activeRoomId: "welcome",
  activeRoomName: "Reception Lobby",
  nearbyDoorId: null,
  openDoors: {},
  playerPosition: { x: 0, y: 0.9, z: 3.2 },
  cameraYaw: 0,
  cameraPitch: 0.16,
  waypointRoomId: null,
  selectedSkill: null,
  settings: {
    lookSensitivity: 1,
    showHints: true,
    soundEnabled: false,
  },
  gameStarted: false,
  mapVisible: true,
  helpVisible: false,
  setActiveRoom: (room) =>
    set((state) => ({
      activeRoomId: room.id,
      activeRoomName: room.name,
      activeSection: room.sectionId ?? state.activeSection,
    })),
  setNearbyDoor: (id) => set({ nearbyDoorId: id }),
  setDoorOpen: (id, open) =>
    set((state) => ({ openDoors: { ...state.openDoors, [id]: open } })),
  setPlayerPosition: (playerPosition) => set({ playerPosition }),
  setCamera: (cameraYaw, cameraPitch) => set({ cameraYaw, cameraPitch }),
  setWaypoint: (waypointRoomId) => set({ waypointRoomId }),
  setSelectedSkill: (selectedSkill) => set({ selectedSkill }),
  updateSettings: (settings) =>
    set((state) => ({ settings: { ...state.settings, ...settings } })),
  setGameStarted: (gameStarted) => set({ gameStarted }),
  setMapVisible: (mapVisible) => set({ mapVisible }),
  setHelpVisible: (helpVisible) => set({ helpVisible }),
}));
