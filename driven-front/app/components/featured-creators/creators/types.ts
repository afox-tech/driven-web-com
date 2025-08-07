import { HOME_QUERYResult } from "@/sanity/types";

export interface CreatorsProps {
  creators: NonNullable<HOME_QUERYResult>["featuredCreators"]["creators"];
}
