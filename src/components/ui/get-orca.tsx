import { ORCA_BREW_INSTALL, ORCA_LINKS } from "@/data/orca-links";
import { cn } from "@/lib/cn";
import { DownloadOrcaLink } from "./download-orca-link";
import { ExternalLink } from "./external-link";
import { InstallCommand } from "./install-command";

interface Props {
  className?: string;
}

/** How to get Orca: the official download page, or one Homebrew command. */
export const GetOrca = ({ className }: Props) => (
  <div className={cn("@container flex flex-col gap-3", className)}>
    <div className="flex flex-wrap items-center gap-3">
      <DownloadOrcaLink />
      <span className="hidden font-mono text-[12px] text-ink-faint @3xl:inline">or</span>
      <InstallCommand command={ORCA_BREW_INSTALL} />
    </div>
    <p className="font-mono text-[11px] text-ink-faint">
      Use the full tap path — the bare <span className="text-ink-muted">orca</span> cask is a different app. ·{" "}
      <ExternalLink href={ORCA_LINKS.site}>onorca.dev</ExternalLink>
    </p>
  </div>
);
