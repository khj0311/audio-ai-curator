import { create } from 'zustand';

export interface ZoneTableProps {
  id: number;
  title: string;
  spot: string;
}

type ZoneState = {
  zoneTable: ZoneTableProps[];
  setZoneTable: (_: ZoneTableProps[]) => void;
};

export const useZoneStore = create<ZoneState>((set) => ({
  zoneTable: [],
  setZoneTable: (zoneTable) => set({ zoneTable }),
}));
