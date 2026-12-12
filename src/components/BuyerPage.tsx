import Link from "next/link";
import {ArrowUpRight} from "lucide-react";
import {buyerPageCopy,type BuyerPageKey} from "@/data/buyer-pages";
import {localePath,type Locale} from "@/lib/site";
import {PRODUCTS} from "@/data/products";
import {ProductCard} from "@/components/ProductCard";
const selection:Record<BuyerPageKey,string[]>={wholesale:["olive-oil","daghmous-honey","moroccan-kessa-glove"],"private-label":["organic-cosmetic-argan-oil-bulk","moroccan-beldi-black-soap-bulk","musk-bars"],export:["organic-prickly-pear-seed-oil-bulk","frankincense-essential-oil","hair-spray"],quality:["moroccan-blue-nila-powder","moroccan-aker-fassi-powder","moroccan-rhassoul-clay-bulk"]};
export function BuyerPage({page,locale}:{page:BuyerPageKey;locale:Locale}){
const c=buyerPageCopy(page,locale),related=selection[page].map(slug=>PRODUCTS.find(p=>p.slug===slug)).filter(p=>p!==undefined);
const quote=locale==="fr"?"Préparer mon devis":locale==="ar"?"جهز طلب عرض السعر":"Prepare a quotation";
const catalog=locale==="fr"?"Explorer le catalogue":locale==="ar"?"اكتشف الكتالوج":"Explore the catalogue";
return <><section className="section-pad"><div className="container-main grid gap-10 lg:grid-cols-2 items-center"><div className="space-y-6"><h1 className="text-page-heading font-semibold">{c.title}</h1><p className="text-lg leading-relaxed">{c.description}</p><Link className="mpo-primary" href={localePath(locale,"/request-quote")}>{quote}<ArrowUpRight size={18}/></Link></div><img src={page==="export"?"/assets/feature-logistics.webp":page==="wholesale"?"/assets/hero-argan-landscape.webp":"/assets/hero-argan.webp"} alt="" className="rounded-2xl w-full h-72 lg:h-[420px] object-cover"/></div></section>
<section className="section-pad border-y border-[var(--color-border-warm)]"><div className="container-main space-y-12">{c.sections.map(s=><article key={s.n} className="grid gap-5 lg:grid-cols-[1fr_1.3fr] border-b border-[var(--color-border-warm)] pb-8"><div><p className="text-[var(--color-crimson)] font-semibold">{s.n}</p><h2 className="text-section-heading font-semibold">{s.heading}</h2></div><p className="text-lg leading-relaxed">{s.body}</p></article>)}</div></section>
<section className="section-pad"><div className="container-main space-y-8"><h2 className="text-section-heading font-semibold">{catalog}</h2><div className="mpo-catalog-grid mpo-related-grid">{related.map(p=><ProductCard key={p.slug} product={p} locale={locale}/>)}</div><Link href={localePath(locale,"/products")} className="mpo-secondary">{catalog}<ArrowUpRight size={16}/></Link></div></section>
<section className="mpo-detail-cta"><div className="container-main"><h2>{quote}</h2><Link href={localePath(locale,"/request-quote")} className="mpo-primary">{quote}<ArrowUpRight size={18}/></Link></div></section></>;
}