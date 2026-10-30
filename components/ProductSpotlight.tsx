import Image from "next/image";
import * as Icons from "./icons";
import type { Product } from "@/lib/products";

/** Spotlight section for one ready-to-deploy product; alternate entries mirror the photo/feature columns. */
export default function ProductSpotlight({ product: p, reverse }: { product: Product; reverse?: boolean }) {
  const titleId = `${p.id}-title`;
  return (
    <section className="sec pms" id={p.id} aria-labelledby={titleId}>
      <div className="wrap">
        <div className="sec-head pms-head rv">
          <div>
            <span className="pms-badge mono"><span className="live-dot" />{p.badge}</span>
            <h2 className="h2" id={titleId}>{p.title} <span className="grad">{p.titleAccent}</span></h2>
          </div>
          <p className="sub">{p.problem}</p>
        </div>

        <div className={`pms-show${reverse ? " rev" : ""}`}>
          <figure className="pms-photo rv">
            <Image src={p.image} alt={p.imageAlt} width={640} height={480} sizes="(max-width:980px) 100vw, 50vw" />
            <figcaption className="pms-ready"><span className="live-dot" />{p.ready}</figcaption>
            <blockquote className="pms-quote">
              <span className="mono">{p.quoteLabel}</span>
              {p.quote}
            </blockquote>
          </figure>

          <div className="pms-mods rv">
            <h3>{p.featuresTitle}</h3>
            <ul>
              {p.features.map((f) => {
                const Icon = Icons[f.icon];
                return (
                  <li key={f.text}><span className="pms-ico"><Icon size={17} /></span>{f.text}<Icons.Check size={15} /></li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="pms-demo glass rv">
          <div>
            <h3>{p.demoTitle}</h3>
            <p>{p.demoText}</p>
          </div>
          <div className="pms-demo-act">
            <a className="btn btn-p mag" href="#contact" data-track={`${p.id}_book_demo`}>{p.demoCta} <Icons.Arrow /></a>
            <small>{p.demoNote}</small>
          </div>
        </div>
      </div>
    </section>
  );
}
