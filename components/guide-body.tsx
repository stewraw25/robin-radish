import Link from "@/components/app-link";
import { ShopLink } from "@/components/shop-link";
import { affiliateUrl, isShopHref } from "@/lib/affiliates";
import type { Block, Inline } from "@/lib/markdown";

const linkClass = "font-medium underline decoration-soil/60 underline-offset-2 hover:decoration-robin";

function RichText({ inlines }: { inlines: Inline[] }) {
  return inlines.map((inline, index) => {
    if (inline.type === "text") return <span key={index}>{inline.text}</span>;
    if (inline.type === "strong") return <strong key={index}>{inline.text}</strong>;
    if (inline.href.startsWith("/")) {
      return (
        <Link key={index} href={inline.href} className={linkClass}>
          {inline.text}
        </Link>
      );
    }
    if (isShopHref(inline.href)) {
      return (
        <ShopLink key={index} href={affiliateUrl(inline.href)}>
          {inline.text}
        </ShopLink>
      );
    }
    return (
      <a key={index} href={inline.href} className={linkClass} rel="noopener">
        {inline.text}
      </a>
    );
  });
}

export function GuideBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-4 text-base leading-relaxed">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2 key={index} className="pt-4 font-heading text-2xl text-foreground">
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3 key={index} className="pt-2 font-heading text-xl text-foreground">
              {block.text}
            </h3>
          );
        }
        if (block.type === "p") {
          return (
            <p key={index}>
              <RichText inlines={block.inlines} />
            </p>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index} className="list-disc space-y-2 pl-5">
              {block.items.map((item, itemIndex) => (
                <li key={itemIndex}>
                  <RichText inlines={item} />
                </li>
              ))}
            </ul>
          );
        }
        if (block.type === "table") {
          return (
            <div
              key={index}
              className="overflow-x-auto rounded-xl border border-border focus-visible:outline-2 focus-visible:outline-offset-2"
              tabIndex={0}
              role="region"
              aria-label="Scrollable table"
            >
              <table className="w-full min-w-[36rem] border-collapse text-left text-sm leading-relaxed">
                <thead className="bg-muted/60">
                  <tr>
                    {block.header.map((cell, cellIndex) => (
                      <th key={cellIndex} scope="col" className="border-b border-border px-3 py-2 align-bottom font-semibold text-foreground">
                        <RichText inlines={cell} />
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {block.rows.map((row, rowIndex) => (
                    <tr key={rowIndex} className="border-b border-border last:border-b-0">
                      {row.map((cell, cellIndex) =>
                        cellIndex === 0 ? (
                          <th key={cellIndex} scope="row" className="px-3 py-2 align-top font-semibold text-foreground">
                            <RichText inlines={cell} />
                          </th>
                        ) : (
                          <td key={cellIndex} className="px-3 py-2 align-top">
                            <RichText inlines={cell} />
                          </td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <ol key={index} className="list-decimal space-y-2 pl-5">
            {block.items.map((item, itemIndex) => (
              <li key={itemIndex}>
                <RichText inlines={item} />
              </li>
            ))}
          </ol>
        );
      })}
    </div>
  );
}
