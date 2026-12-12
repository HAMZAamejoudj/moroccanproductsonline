import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { productCopy } from "@/data/product-copy";
import { categoryCopy } from "@/data/category-copy";
import { getProductImage } from "@/data/product-images";
import type { Product } from "@/data/products";
import { localePath, type Locale } from "@/lib/site";
import { ProductImage } from "./ProductImage";
const ui={en:{details:"Explore product",quote:"Request quote",request:"Availability on request"},fr:{details:"Découvrir le produit",quote:"Demander un devis",request:"Disponibilité sur demande"},ar:{details:"اكتشف المنتج",quote:"اطلب عرض سعر",request:"التوفر عند الطلب"}};
export function ProductCard({product,locale}:{product:Product;locale:Locale}){
 const copy=productCopy(product,locale);const l=ui[locale];const href=localePath(locale,`/products/${product.slug}`);
 return <article className="mpo-catalog-card group"><Link href={href} className="mpo-card-photo" aria-label={copy.title}><ProductImage {...getProductImage(product.slug,product.category)} label={copy.title} category={product.category} locale={locale}/></Link><div className="mpo-card-content"><p className="mpo-card-category">{categoryCopy(locale,product.category).name}</p><h2><Link href={href}>{copy.title}</Link></h2><p className="mpo-card-description">{copy.summary}</p>{product.inquiryOnly&&<small className="mpo-card-status">{l.request}</small>}<div className="mpo-card-actions"><Link href={href}>{l.details}<ArrowUpRight size={16}/></Link>{product.slug!=="traditional-moroccan-kohl"&&<Link href={localePath(locale,`/request-quote?product=${product.slug}`)} className="mpo-quote-link">{l.quote}</Link>}</div></div></article>;
}
