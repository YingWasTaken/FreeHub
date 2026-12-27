import "./PrivacyPage.scss";

type ExternalLinkProps = { href: string; children: string };

function ExternalLink({ href, children }: ExternalLinkProps) {
    return (
        <a href={href} target="_blank" rel="noopener noreferrer">
            {children}
            <span className="sr-only"> (opens in a new tab)</span>
        </a>
    );
}

export default function PrivacyPage() {
    return (
        <article className="privacy-page">
            <h1 className="page-title">Privacy & Data Use</h1>
            <p className="privacy-updated">Last updated: December 27, 2026</p>

            <p className="privacy-lead">
                FreeHub has no accounts, no ads, no analytics, and no cookies.
                We don’t collect, store, or sell your personal data.
            </p>

            <h2>Searches</h2>
            <p>
                Searches and filters run in your browser. What you type is added
                to the page address so you can share or bookmark the results. If
                you reload or open one of those addresses, our hosting provider,
                Vercel, receives it like any other page request.
            </p>

            <h2>Cookies and Local Storage</h2>
            <p>
                FreeHub doesn’t set cookies or save anything in your browser’s
                local storage. Your browser may cache files so pages load
                faster.
            </p>

            <h2>Services That Receive Your IP Address</h2>
            <p>
                Your browser contacts these services to load the site. Each one
                receives your IP address and basic browser details, and handles
                them under its own policy.
            </p>
            <ul>
                <li>
                    <strong>Google Fonts</strong> serves the site’s font.{" "}
                    <ExternalLink href="https://developers.google.com/fonts/faq/privacy">
                        Google Fonts privacy
                    </ExternalLink>
                </li>
                <li>
                    <strong>cdnjs, run on Cloudflare</strong>, serves the icons.{" "}
                    <ExternalLink href="https://www.cloudflare.com/privacypolicy/">
                        Cloudflare privacy policy
                    </ExternalLink>
                </li>
                <li>
                    <strong>Vercel</strong> hosts the site and may keep
                    technical logs for security.{" "}
                    <ExternalLink href="https://vercel.com/legal/privacy-policy">
                        Vercel privacy policy
                    </ExternalLink>
                </li>
            </ul>

            <h2>Links to Other Sites</h2>
            <p>
                Every resource opens a site we don’t run, and so does our
                Discord. Once you’re there, that site’s privacy policy applies.
                Our links don’t tell it which FreeHub page you came from.
            </p>

            <h2>Using the Resources</h2>
            <p>
                We list resources that are described as free, but we don’t own
                them, and their terms can change. Check the license on each site
                before you use something in a project.
            </p>

            <h2>Your Rights and Contact</h2>
            <p>
                Depending on where you live, you may have the right to access,
                correct, or delete personal data about you. We don’t hold any
                through this site, but you can ask us anything on{" "}
                <ExternalLink href="https://discord.gg/V2CShbdJP3">
                    Discord
                </ExternalLink>
                .
            </p>

            <h2>Changes</h2>
            <p>
                If the way FreeHub handles data changes, we’ll update this page
                and the date at the top.
            </p>
        </article>
    );
}
