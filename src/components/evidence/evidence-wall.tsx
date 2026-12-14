"use client";
import { useState } from "react";
import type { EvidenceCategory, EvidenceItem } from "@/content/portfolio/evidence";
import { EvidenceCard } from "./evidence-card";
import { ProofNavigator } from "@/components/portfolio/proof-navigator";
export function EvidenceWall({ evidence }: { evidence: EvidenceItem[] }) {
 const [filter,setFilter] = useState<EvidenceCategory|null>(null);
 const items = filter ? evidence.filter(e=>e.category===filter) : evidence;
 const availableCategories=Array.from(new Set(evidence.map(e=>e.category)));
 return <><ProofNavigator onChange={setFilter} categories={availableCategories}/><div className="evidence-grid">{items.map(e=><EvidenceCard key={e.id} item={e}/>)}</div>{items.length===0?<p role="status" className="h-copy">No hay proyectos públicos en esta categoría.</p>:null}</>;
}
