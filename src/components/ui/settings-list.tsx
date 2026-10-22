import type { OrcaSetting } from "@/data/orca-settings";

interface Props {
  settings: OrcaSetting[];
}

/** Settings as Orca labels them: where, which value, and why. */
export const SettingsList = ({ settings }: Props) => (
  <dl className="divide-y divide-line overflow-hidden rounded-lg border border-line bg-panel">
    {settings.map((setting) => (
      <div key={setting.path} className="grid gap-1 px-4 py-3 @2xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,3fr)] @2xl:gap-4">
        <dt className="font-mono text-[12px] text-ink">{setting.path}</dt>
        <dd className="font-mono text-[12px] text-ansi-green">{setting.value}</dd>
        <dd className="text-[13px] text-ink-muted">{setting.why}</dd>
      </div>
    ))}
  </dl>
);
