"use client";
import { useEffect, useState } from "react";
import type { ProductCategorySlug } from "@/data/products";
import type { ImageEntry } from "@/data/product-images";
import type { Locale } from "@/lib/site";
interface ProductImageProps extends ImageEntry {label:string; category:ProductCategorySlug; className?:string; dark?:boolean; locale?:Locale;}
const notes = {en:{pending:"Product photo on request",reference:"Partner catalogue reference",illustration:"Illustrative visual"},fr:{pending:"Photo du produit sur demande",reference:"Visuel du catalogue partenaire",illustration:"Visuel illustratif"},ar:{pending:"صورة المنتج عند الطلب",reference:"صورة مرجعية من كتالوج الشريك",illustration:"صورة توضيحية"}};
function ImageContent({src,alt,genuine,kind,fallbackSrc,label,className="",locale="en"}:ProductImageProps){
 const [failed,setFailed]=useState(false);const [fallbackFailed,setFallbackFailed]=useState(false);const [loaded,setLoaded]=useState(false);
 useEffect(()=>{if(!src.startsWith("https://")||loaded||failed)return;const timeout=window.setTimeout(()=>setFailed(true),4500);return ()=>window.clearTimeout(timeout);},[src,loaded,failed]);
 const image=failed?(fallbackFailed?"":fallbackSrc):src;
 const type=failed?"illustration":kind;
 if(image)return <div className="mpo-product-visual"><img src={image} alt={label+(type?` — ${notes[locale][type]}`:alt?` — ${alt}`:"")} onLoad={()=>setLoaded(true)} onError={()=>failed?setFallbackFailed(true):setFailed(true)} className={`h-full w-full object-contain product-photo ${className}`} decoding="async"/><span className="mpo-visual-credit">{type?notes[locale][type]:genuine?"":notes[locale].reference}</span></div>;
 return <div className={`mpo-product-placeholder ${className}`}><span aria-hidden="true" className="mpo-placeholder-rule"/><span className="mpo-placeholder-name">{label}</span><small>{notes[locale].pending}</small></div>;
}
export function ProductImage(props:ProductImageProps){return <ImageContent key={`${props.src}|${props.label}`} {...props}/>;}
