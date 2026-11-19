import "./ResourceList.scss";
import { useEffect, useRef, useState } from "react";
import type { SearchableAsset } from "../../lib/catalog";
import { hostOf } from "../../lib/catalog";

const PAGE_SIZE = 60;

type ListAsset = Pick<
    SearchableAsset,
    "id" | "title" | "description" | "url" | "tags" | "categorySlug" | "categoryName"
>;

type ResourceListProps = {
    assets: ListAsset[];
    showCategory?: boolean;
    pageSize?: number;
    // h2 under a page title, h3 under a section heading.
    headingLevel?: "h2" | "h3";
};

export default function ResourceList({
    assets,
    showCategory = false,
    pageSize = PAGE_SIZE,
    headingLevel: Heading = "h2",
}: ResourceListProps) {
    const [visible, setVisible] = useState<number>(pageSize);
    const sentinel = useRef<HTMLButtonElement>(null);
    const hasMore = visible < assets.length;

    useEffect(() => {
        setVisible(pageSize);
    }, [assets, pageSize]);

    useEffect(() => {
        const target = sentinel.current;
        if (!target) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible((count) => count + pageSize);
                }
            },
            { rootMargin: "600px" }
        );
        observer.observe(target);
        return () => observer.disconnect();
    }, [hasMore, visible, pageSize]);

    return (
        <>
            <ul className="resource-list">
                {assets.slice(0, visible).map((asset) => (
                    <li key={`${asset.categorySlug}-${asset.id}`}>
                        <a
                            href={asset.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resource"
                        >
                            <Heading className="resource-title">
                                {asset.title}
                                <span className="sr-only">
                                    {" "}
                                    (opens in a new tab)
                                </span>
                            </Heading>
                            <i
                                className="fa-solid fa-arrow-up-right resource-arrow"
                                aria-hidden="true"
                            ></i>
                            {asset.description && <p>{asset.description}</p>}
                            <div className="resource-meta">
                                <span className="resource-host" translate="no">
                                    {hostOf(asset.url)}
                                </span>
                                {showCategory && (
                                    <span className="resource-tag">
                                        {asset.categoryName}
                                    </span>
                                )}
                                {asset.tags?.map((tag) => (
                                    <span key={tag} className="resource-tag">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </a>
                    </li>
                ))}
            </ul>

            {hasMore && (
                <button
                    ref={sentinel}
                    type="button"
                    className="button resource-more"
                    onClick={() => setVisible((count) => count + pageSize)}
                >
                    Show More
                </button>
            )}
        </>
    );
}
