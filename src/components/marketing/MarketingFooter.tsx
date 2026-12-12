import Link from "next/link";

export function MarketingFooter() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <span>
        © {year} STRATEGICWAVE · A HALFWAVE PLATFORMS PRODUCT
      </span>
      <div className="foot-links">
        <a href="#top">Back to top ↑</a>
        <Link href="/features">Features</Link>
        <Link href="/contact">Contact ↗</Link>
        <span>Built for the next visit.</span>
      </div>
    </footer>
  );
}
