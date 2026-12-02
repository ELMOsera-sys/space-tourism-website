import { createContext, useContext, type ReactNode } from "react";
import jsonData from "../data-p.json";

export interface Destination {
  name: string;
  images: { png: string; webp: string };
  description: string;
  distance: string;
  travel: string;
}

export interface CrewMember {
  name: string;
  images: { png: string; webp: string };
  role: string;
  bio: string;
}

export interface Technology {
  name: string;
  images: { portrait: string; landscape: string };
  description: string;
}

export interface Data {
  destinations: Destination[];
  crew: CrewMember[];
  technology: Technology[];
}

const data: Data = jsonData;

type DataContextValue = {
  data: Data;
};

export const dataContext = createContext<DataContextValue | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  return (
    <dataContext.Provider value={{ data }}>{children}</dataContext.Provider>
  );
}

export function useData() {
  const context = useContext(dataContext);
  if (!context) {
    throw new Error("useData must be used within a DataProvider");
  }
  return context;
}
