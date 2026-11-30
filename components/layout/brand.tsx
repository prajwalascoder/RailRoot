import Image from "next/image";

export function Brand({ symbol = false, eager = false, className = "" }: { symbol?: boolean; eager?: boolean; className?: string }) {
  const asset = symbol ? "symbol" : "wordmark";
  return (
    <span className={`brand ${symbol ? "brand-symbol" : ""} ${className}`}>
      <Image className="brand-light" src={`/branding/${asset}-light.png`} alt={symbol ? "" : "Railroot"} width={symbol ? 215 : 423} height={symbol ? 175 : 84} loading={eager ? "eager" : "lazy"} unoptimized />
      <Image className="brand-dark" src={`/branding/${asset}-dark.png`} alt="" width={symbol ? 215 : 423} height={symbol ? 175 : 84} loading={eager ? "eager" : "lazy"} unoptimized />
    </span>
  );
}
