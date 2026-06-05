export default function PageHeader({ eyebrow, title, actions }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase text-privio-green">
            {eyebrow}
          </p>
        )}
        <h1 className="text-2xl font-bold text-privio-text sm:text-3xl">
          {title}
        </h1>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
