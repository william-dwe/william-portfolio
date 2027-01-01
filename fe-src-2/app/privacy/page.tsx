import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy — William Wibowo",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 pt-28 pb-16">
      {/* The root layout's loading overlay is only removed by JavaScript. */}
      <noscript>
        <style>{`.page-loader { display: none; }`}</style>
      </noscript>
      <h1 className="text-3xl font-semibold tracking-tight text-white">
        Privacy policy: personal backup app
      </h1>
      <p className="mt-6 leading-relaxed text-zinc-300">
        This app is used only by its owner, to store encrypted backups in the
        owner&apos;s own Google Drive. It can access only the files it created
        itself. It collects no data from anyone else and shares nothing with
        third parties.
      </p>
    </div>
  );
}
