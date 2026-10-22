import type { ReactNode } from "react";

export interface SlideProps {
  index: number;
}

export interface SlideDefinition {
  id: string;
  title: string;
  Slide: (props: SlideProps) => ReactNode;
}
