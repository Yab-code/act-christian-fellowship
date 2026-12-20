import ReactMarkdown from "react-markdown";

// Renders user-written Markdown safely: raw HTML is not rendered (react-markdown
// default), inline images are dropped (articles use a cover image only), and
// links open in a new tab without passing referrer or ranking credit.
export default function Markdown({ children }: { children: string }) {
  return (
    <div className="markdown">
      <ReactMarkdown
        disallowedElements={["img"]}
        unwrapDisallowed
        components={{
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer nofollow ugc">
              {children}
            </a>
          ),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}
