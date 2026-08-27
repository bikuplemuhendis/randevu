import { Button } from "./Button";

export function ErrorState({
  title,
  body,
  onRetry,
}: {
  title: string;
  body: string;
  onRetry?: () => void;
}) {
  return (
    <div className="k-card flex flex-col items-start gap-4 border-danger/30 px-6 py-10">
      <p className="k-label text-danger">Hata</p>
      <h2 className="font-display text-3xl leading-none">{title}</h2>
      <p className="max-w-md text-sm leading-6 text-soft">{body}</p>
      {onRetry ? (
        <Button variant="line" onClick={onRetry}>
          Yeniden dene
        </Button>
      ) : null}
    </div>
  );
}
