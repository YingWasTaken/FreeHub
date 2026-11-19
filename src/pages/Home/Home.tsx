import "./Home.scss";
import type { FormEvent } from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import ResourceList from "../../components/ResourceList/ResourceList";
import picksJson from "../../assets/db/picks.json";
import {
    categories,
    categorySlug,
    findCategory,
    formatCount,
    totalResources,
} from "../../lib/catalog";
import useSlashFocus from "../../lib/useSlashFocus";

const picks = picksJson.map((pick) => ({
    ...pick,
    categorySlug: pick.category,
    categoryName: findCategory(pick.category)?.name ?? "",
}));

export default function Home() {
    const [query, setQuery] = useState<string>("");
    const navigate = useNavigate();
    const input = useSlashFocus();

    const handleSubmit = (event: FormEvent<HTMLFormElement>): void => {
        event.preventDefault();
        navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    };

    return (
        <section className="home">
            <div className="hero">
                <h1 className="page-title">Free resources for developers.</h1>
                <p>
                    {formatCount(totalResources)} assets, tools, and APIs you
                    can use for free, all in one place.
                </p>
                <form onSubmit={handleSubmit} role="search">
                    <div className="field-wrap">
                        <input
                            ref={input}
                            className="field"
                            type="search"
                            name="q"
                            autoComplete="off"
                            spellCheck={false}
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder="Search fonts, icons, APIs…"
                            aria-label="Search all resources"
                        />
                        <kbd aria-hidden="true">/</kbd>
                    </div>
                    <button type="submit" className="button">
                        Search
                    </button>
                </form>
            </div>

            <h2 className="home-heading">Browse by Category</h2>
            <ul className="category-index">
                {categories.map((category) => (
                    <li key={category.id}>
                        <Link to={`/${categorySlug(category.name)}`}>
                            <h3>
                                <i
                                    className={category.icon}
                                    aria-hidden="true"
                                ></i>
                                {category.name}
                            </h3>
                            <strong>{formatCount(category.count)}</strong>
                            <p>{category.description}</p>
                        </Link>
                    </li>
                ))}
            </ul>

            <h2 className="home-heading">Start Here</h2>
            <p className="home-lead">
                One hand-picked resource from each category.
            </p>
            <ResourceList assets={picks} showCategory headingLevel="h3" />

            <a
                className="home-licenses"
                href={`${import.meta.env.BASE_URL}third-party-notices.txt`}
                target="_blank"
                rel="noopener noreferrer"
            >
                Licenses
            </a>
        </section>
    );
}
