import type { MediaValue, PortableTextBlock } from "emdash";

export interface PageData {
  title: string;
  slug: string;
  banner?: MediaValue;
  order: number;
  menu_title: string;
  visible: boolean;
  group?: string;
  body: PortableTextBlock[];
}

export interface EventData {
  title: string;
  banner?: MediaValue;
  date: string;
  time: string;
  location: string;
  tickets?: string;
  tickets_link?: string;
  visible: boolean;
  maps?: string;
  body: PortableTextBlock[];
}

export interface SiteConfig {
  main_image?: MediaValue;
  logo?: MediaValue;
}
