import { createHighlighter } from "shiki";

export const CODE_LANGUAGES = ["bash", "lua", "json", "yaml", "markdown", "text"] as const;

export type CodeLanguage = (typeof CODE_LANGUAGES)[number];

const highlighter = await createHighlighter({ themes: ["vitesse-black"], langs: [...CODE_LANGUAGES] });

/** Highlights code to HTML at build time. */
export const highlight = (code: string, lang: CodeLanguage) =>
  highlighter.codeToHtml(code, { lang, theme: "vitesse-black" });
