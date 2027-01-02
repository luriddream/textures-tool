import type { Coordinate } from "./Coordinate";

export interface Viewport {
  center: Coordinate;
  zoom: number;
}
