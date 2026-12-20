import Link from "next/link";
import { coverUrl } from "@/lib/env";
import { formatDate } from "@/lib/format";
import type { Language } from "@/lib/i18n/dictionary";
import type { ArticleWithAuthor } from "@/lib/types";

/** Articles as a numbered index, like the contents page of a zine. */
export default function ArticleList({
  articles,
  language,
  byLabel,
  startAt = 1,
}: {
  articles: ArticleWithAuthor[];
  language: Language;
  byLabel: string;
  startAt?: number;
}) {
  return (
    <ol className="index">
      {articles.map((article, i) => {
        const cover = coverUrl(article.cover_image_path);
        return (
          <li key={article.id}>
            <Link href={`/articles/${article.slug}`}>
              <span className="index-num">{String(startAt + i).padStart(2, "0")}</span>
              <span className="index-title" lang={article.language}>
                {article.title}
                {article.excerpt && <span className="index-excerpt line-clamp-2">{article.excerpt}</span>}
              </span>
              <span className="index-meta">
                {byLabel} {article.author?.display_name ?? "—"}
                {article.published_at && (
                  <>
                    <br />
                    {formatDate(article.published_at, language)}
                  </>
                )}
              </span>
              {cover ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={cover} alt="" loading="lazy" className="index-cover" />
              ) : (
                <span className="hidden md:block" />
              )}
            </Link>
          </li>
        );
      })}
    </ol>
  );
}
