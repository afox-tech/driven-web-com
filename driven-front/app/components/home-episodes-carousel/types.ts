import { HOME_QUERYResult } from "@/sanity/types";

export interface EpisodesProps {
  data: NonNullable<HOME_QUERYResult>["featuredShow"]["show"]["episodes"];
}
