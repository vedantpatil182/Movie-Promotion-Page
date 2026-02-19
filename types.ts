
export enum AppSection {
  HOME = 'home',
  CHARACTERS = 'characters',
  MEDIA = 'media',
  TIMELINE = 'timeline',
  TICKETS = 'tickets'
}

export interface Character {
  id: string;
  name: string;
  class: string;
  color: string;
  description: string;
  powerLevel: number;
  image: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
}

export interface TimelineEra {
  id: string;
  name: string;
  year: string;
  tagline: string;
  description: string;
  image: string;
}
