import { Deck } from "@/components/deck/deck";
import { SLIDES } from "@/slides";

export default function Page() {
  return (
    <Deck
      slides={SLIDES.map(({ id, title, Slide }, index) => ({ id, title, content: <Slide index={index + 1} /> }))}
    />
  );
}
