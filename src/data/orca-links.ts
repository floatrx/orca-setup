/** Official Orca addresses, used by the slides and the references. */
export const ORCA_LINKS = {
  site: "https://www.onorca.dev",
  download: "https://www.onorca.dev/download",
  releases: "https://github.com/stablyai/orca/releases",
  source: "https://github.com/stablyai/orca",
} as const;

/** Platforms the official download page offers. */
export const ORCA_PLATFORMS = "macOS · Windows · Linux";

/** Homebrew install from Orca's own tap — the bare `orca` cask is an unrelated, disabled app. */
export const ORCA_BREW_INSTALL = "brew install --cask stablyai/orca/orca";
