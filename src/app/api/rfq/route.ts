import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import {PRODUCTS} from "@/data/products";

// The destination must be an owner-configured HTTPS webhook that actually
// stores or forwards RFQs. Never confirm delivery merely because a log was written.
export async function POST(request: Request) {
  try {
    const raw: unknown = await request.json();
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) return NextResponse.json({error:"Invalid request."},{status:400});
    const source = raw as Record<string, unknown>;
    const get = (key:string, limit=250) => typeof source[key] === "string" ? source[key].trim().slice(0,limit) : "";
    const payload = {companyName:get("companyName"), contactName:get("contactName"),email:get("email"),phone:get("phone"),country:get("country"),orderType:get("orderType"),productInterest:get("productInterest"),volume:get("volume"),incoterms:get("incoterms"),notes:get("notes",2000)};
    if(Array.isArray(source.items)){
      if(source.items.length<1 || source.items.length>18) return NextResponse.json({error:"Invalid buying list."},{status:400});
      const items=source.items.map((raw:unknown)=>{
        if(!raw||typeof raw!=="object") return null;
        const v=raw as Record<string,unknown>;
        const product=PRODUCTS.find(p=>p.slug===v.slug && p.slug!=="traditional-moroccan-kohl");
        const quantity=typeof v.quantity==="string"?v.quantity.trim().slice(0,100):"";
        return product&&quantity?{slug:product.slug,name:product.name,quantity}:null;
      });
      if(items.some(p=>!p)||new Set(items.map(p=>p?.slug)).size!==items.length) return NextResponse.json({error:"Invalid product or quantity."},{status:400});
      payload.productInterest=items.map(p=>p!.name).join(", ");
      payload.volume=items.map(p=>`${p!.name}: ${p!.quantity}`).join("\n");
    }
    if (!payload.companyName || !payload.contactName || !payload.email || !payload.phone || !payload.country || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email)) return NextResponse.json({error:"Please complete all required fields with a valid email."},{status:400});
    const endpoint=process.env.RFQ_WEBHOOK_URL;
    if(!endpoint || !endpoint.startsWith("https://")) return NextResponse.json({error:"Online delivery is not configured. Please use email or WhatsApp to send your inquiry."},{status:503});
    const referenceId=`MPO-RFQ-${randomUUID().slice(0,12).toUpperCase()}`;
    const headers:Record<string,string>={"Content-Type":"application/json"};
    if(process.env.RFQ_WEBHOOK_TOKEN) headers.Authorization=`Bearer ${process.env.RFQ_WEBHOOK_TOKEN}`;
    const response=await fetch(endpoint,{method:"POST",headers,body:JSON.stringify({...payload,referenceId,receivedAt:new Date().toISOString()}),signal:AbortSignal.timeout(10000),redirect:"error"});
    if(!response.ok) return NextResponse.json({error:"Online delivery failed. Please send your inquiry by email or WhatsApp."},{status:502});
    return NextResponse.json({ok:true,referenceId},{status:201});
  } catch {
    return NextResponse.json({error:"Online delivery could not be completed. Please use email or WhatsApp."},{status:502});
  }
}
