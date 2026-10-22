import { Kbd } from "@/components/ui/kbd";

interface Props {
  hasQueue: boolean;
  canCycle: boolean;
}

/** What → will do right now in the demo composer. */
export const ComposerHint = ({ hasQueue, canCycle }: Props) => {
  if (canCycle) {
    return (
      <>
        <Kbd>→</Kbd> next variant · <Kbd>↵</Kbd> send · or keep typing
      </>
    );
  }
  if (hasQueue) {
    return (
      <>
        <Kbd>→</Kbd> insert · <Kbd>→</Kbd> again to cycle · <Kbd>↵</Kbd> send
      </>
    );
  }
  return <>type freely — → moves the caret</>;
};
