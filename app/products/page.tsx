import { Eyebrow, ArrowLink, SectionTitle } from "@/components/ui";
import { DistroLink } from "@/components/distro-link";
import { DistroDemo } from "@/features/distro/distro-demo";
import { PosDemo } from "@/features/pos/pos-demo";
export const metadata = {
  title: "Products",
  description:
    "Explore Distro and the retail POS experience, with working product demonstrations.",
  alternates: { canonical: "/products" },
};
export default function Products() {
  return (
    <div className="container products-page">
      <div className="page-heading">
        <Eyebrow>PRODUCTS / EXPLORE THE EXPERIENCE</Eyebrow>
        <h1>
          Built to work together<span className="blue">.</span>
        </h1>
        <p>
          Connected workflows, thoughtful interfaces and hands-on
          demonstrations.
        </p>
      </div>
      <section className="lab-section">
        <SectionTitle number="01" label="DISTRIBUTION" title="Distro.">
          <p>
            Explore the hosted Distro demo or try the synthetic order workflow
            below.
          </p>
          <ArrowLink href="/projects/distro">Read the case study</ArrowLink>
        </SectionTitle>
        <div className="product-demo-action">
          <DistroLink />
          <p className="evidence-caption">
            Owner-provided demo · opens in a new tab
          </p>
        </div>
        <DistroDemo />
      </section>
      <section className="lab-section">
        <SectionTitle
          number="02"
          label="RETAIL"
          title="A complete checkout experience."
        >
          <p>
            Build a sample cart, validate stock and preview a receipt. No real
            payments.
          </p>
          <ArrowLink href="/projects/retail-pos">Read the case study</ArrowLink>
        </SectionTitle>
        <PosDemo />
      </section>
    </div>
  );
}
