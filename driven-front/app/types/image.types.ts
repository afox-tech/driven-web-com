import { SanityImageMetadata } from "@/sanity/types";
export interface SanityImage {
  _id: string | null;
  url: string | null;
  metadata: SanityImageMetadata | null;
}
