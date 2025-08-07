import { HOME_QUERYResult } from "@/sanity/types";

export interface FeaturedShowProps {
  data: NonNullable<HOME_QUERYResult>["featuredShow"];
}
