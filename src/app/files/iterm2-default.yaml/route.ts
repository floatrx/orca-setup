import { ITERM2_DEFAULT } from "@/data/theme";
import { toWarpYaml } from "@/data/warp-yaml";

export const dynamic = "force-static";

export const GET = () =>
  new Response(toWarpYaml(ITERM2_DEFAULT), {
    headers: { "Content-Type": "text/yaml; charset=utf-8" },
  });
