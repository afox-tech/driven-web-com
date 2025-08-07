import { HOME_QUERYResult } from "@/sanity/types";

export interface FeaturedCreatorsProps {
  data: NonNullable<HOME_QUERYResult>["featuredCreators"];
}
