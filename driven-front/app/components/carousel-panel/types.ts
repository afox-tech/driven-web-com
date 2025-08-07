import { HOME_QUERYResult } from "@/sanity/types";

export interface CarouselPanelProps {
  data: NonNullable<HOME_QUERYResult>["carouselPanel"];
}
