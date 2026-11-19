import "./SearchPage.scss";
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ResourceList from "../../components/ResourceList/ResourceList";
import type { SearchableAsset } from "../../lib/catalog";
import {
    formatCount,
    loadEverything,
    searchAssets,
    totalResources,
} from "../../lib/catalog";
import useSlashFocus from "../../lib/useSlashFocus";

// Focusing on load is only useful with a keyboard; on phones it pops the keyboard over the page.
const finePointer = window.matchMedia("(pointer: fine)").matches;

export default function SearchPage() {
    const [params, setParams] = useSearchParams();
    const [assets, setAssets] = useState<SearchableAsset[] | null>(null);
    const query = params.get("q") ?? "";
    const input = useSlashFocus();

    useEffect(() => {
        if (finePointer) input.current?.focus();
    }, [input]);

    useEffect(() => {
        let active = true;
        loadEverything().then((loaded) => {
            if (active) setAssets(loaded);
        });
        return () => {
            active = false;
        };
    }, []);

    const results = useMemo(
        () => (query.trim() ? searchAssets(assets ?? [], query) : []),
        [assets, query]
    );

    const summary = (): string => {
        if (!query.trim()) {
            return `Search across ${formatCount(totalResources)} resources.`;
        }
        if (!assets) return "Loading…";
        if (results.length === 0) {
            return "No results. Try a shorter or more general word.";
        }
        const label = results.length === 1 ? "result" : "results";
        return `${formatCount(results.length)} ${label}`;
    };

    return (
        <section className="search-page">
            <h1 className="page-title">Search</h1>
            <div className="field-wrap">
                <input
                    ref={input}
                    className="field"
                    type="search"
                    name="q"
                    autoComplete="off"
                    spellCheck={false}
                    value={query}
                    onChange={(event) =>
                        setParams(
                            event.target.value ? { q: event.target.value } : {},
                            { replace: true }
                        )
                    }
                    placeholder="Search fonts, icons, APIs…"
                    aria-label="Search all resources"
                />
                <kbd aria-hidden="true">/</kbd>
            </div>
            <p className="search-summary" role="status">
                {summary()}
            </p>
            <ResourceList assets={results} showCategory />
        </section>
    );
}
