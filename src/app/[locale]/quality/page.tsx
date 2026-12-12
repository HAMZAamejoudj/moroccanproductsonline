import type {Metadata} from "next";
import {isValidLocale,buildLocalizedAlternates} from "@/lib/site";
import {buyerPageCopy} from "@/data/buyer-pages";
import {BuyerPage} from "@/components/BuyerPage";
type Props={params:Promise<{locale:string}>};
export async function generateMetadata({params}:Props):Promise<Metadata>{const {locale:raw}=await params;const locale=isValidLocale(raw)?raw:"en";const c=buyerPageCopy("quality",locale);return {title:c.title,description:c.description,alternates:buildLocalizedAlternates(locale,"/quality")};}
export default async function Page({params}:Props){const {locale:raw}=await params;const locale=isValidLocale(raw)?raw:"en";return <BuyerPage page="quality" locale={locale}/>;}
