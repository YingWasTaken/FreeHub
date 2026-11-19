import { useEffect, useRef } from "react";

// Pressing "/" anywhere outside a text field focuses the returned input.
export default function useSlashFocus() {
    const input = useRef<HTMLInputElement>(null);

    useEffect(() => {
        const onKeyDown = (event: KeyboardEvent): void => {
            const target = event.target as HTMLElement;
            const typing =
                target.isContentEditable ||
                ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName);
            if (event.key !== "/" || typing || event.metaKey || event.ctrlKey) {
                return;
            }
            event.preventDefault();
            input.current?.focus();
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, []);

    return input;
}
