import { Fragment } from 'react';
import { Link } from 'react-router-dom';

const LINK_PATTERN = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;
const LINK_CLASS = 'text-primary font-semibold underline underline-offset-2 hover:text-primary-dark transition-colors';

// Renders copy held as a plain string, turning [anchor](/path) into an internal link.
export default function RichText({ text, linkClassName = LINK_CLASS }) {
    // split() with two capture groups yields: text, anchor, path, text, anchor, path, ...
    const parts = text.split(LINK_PATTERN);

    return parts.map((part, i) => {
        if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
        if (i % 3 === 1) return <Link key={i} to={parts[i + 1]} className={linkClassName}>{part}</Link>;
        return null;
    });
}
