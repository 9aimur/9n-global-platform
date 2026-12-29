import { MadeAt } from "./made-at";
import { RefreshButton } from "./refresh-button";

export const dynamic = "force-static";

export default function SystemCheckPage() {
  return (
    <div className="wrap max-w-3xl py-14">
      <h1 className="text-4xl">System check</h1>
      <p className="mt-4 text-lg">This page is stored on the server. Reloading it keeps the same time. Pressing the button tells the server to make it again, which is how website edits will appear without a new deployment.</p>
      <div className="my-8 rounded-card border border-line p-6"><p className="text-sm text-note">Page made at</p><MadeAt value={new Date().toISOString()} /></div>
      <RefreshButton />
    </div>
  );
}
