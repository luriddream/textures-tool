import type { Coordinate } from "./Coordinate";

export interface Rip {
  id: number;
  imageId: number;
  name: string;
  width: number;
  height: number;
  coordinates: [Coordinate, Coordinate, Coordinate, Coordinate];
}
