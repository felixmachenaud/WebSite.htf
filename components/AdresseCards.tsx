// Plans Google Maps affichés d'office (choix du client du 1er décembre 2026, voir DECISIONS.md).
function MapCard({ title, address, linkLabel }: { title: string; address: string; linkLabel: string }) {
  const q = encodeURIComponent(address);
  return (
    <div className="w-full max-w-md overflow-hidden rounded-lg bg-white shadow-xl">
      <div className="p-6 md:p-8">
        <h3 className="font-serif text-xl font-bold text-slate-800">{title}</h3>
        <p className="mt-2 text-slate-600">{address}</p>
      </div>
      <iframe
        title={`Plan Google Maps : ${title}`}
        src={`https://www.google.com/maps?q=${q}&z=16&hl=fr&output=embed`}
        className="block aspect-[4/3] w-full border-0 md:aspect-video"
        loading="lazy"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
      />
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${q}`}
        target="_blank"
        rel="noopener noreferrer"
        className="block px-6 py-4 text-sm font-medium text-[#183e31] underline-offset-4 hover:underline md:px-8"
      >
        {linkLabel}
      </a>
    </div>
  );
}

export function AdresseCards({
  mapButton,
  collegeTitle,
  lyceeTitle,
  collegeAddress,
  lyceeAddress,
}: {
  mapButton: string;
  collegeTitle: string;
  lyceeTitle: string;
  collegeAddress: string;
  lyceeAddress: string;
}) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center justify-center gap-6 md:flex-row md:items-stretch">
      <MapCard title={collegeTitle} address={collegeAddress} linkLabel={mapButton} />
      <MapCard title={lyceeTitle} address={lyceeAddress} linkLabel={mapButton} />
    </div>
  );
}
