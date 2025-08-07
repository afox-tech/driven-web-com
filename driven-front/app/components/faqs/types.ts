import { HOME_QUERYResult } from "@/sanity/types";

export interface FaqProps {
  data: NonNullable<HOME_QUERYResult>["faqs"];
}
