export type Section = 'scan' | 'map' | 'progress' | 'guide';

export enum WasteCategory {
  PLASTICO = 'Plástico',
  PAPEL = 'Papel',
  VIDRIO = 'Vidrio',
  METAL = 'Metal',
  ORGANICO = 'Orgánico',
  NO_RECICLABLE = 'No reciclable',
  PELIGROSO = 'Peligroso',
}

export interface Geolocation {
  latitude: number;
  longitude: number;
}
