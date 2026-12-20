import PosterMark, { type PosterMarkShape } from "./PosterMark";

/** Orange poster header for inner pages, with a giant outline of a logo shape behind. */
export default function PagePoster({
  kicker,
  title,
  intro,
  mark,
}: {
  kicker: string;
  title: string;
  intro?: string;
  mark: PosterMarkShape;
}) {
  return (
    <header className="page-poster on-poster">
      <PosterMark shape={mark} />
      <div className="container-site page-poster-inner">
        <p className="kicker">{kicker}</p>
        <h1 className="display">{title}</h1>
        {intro && <p className="whitespace-pre-line">{intro}</p>}
      </div>
    </header>
  );
}
