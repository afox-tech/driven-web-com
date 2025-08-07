import { HOME_QUERYResult } from "@/sanity/types";

export interface HeroPropsType {
  data: NonNullable<HOME_QUERYResult>["hero"];
}
