"use client";
import{useState}from"react";
import{PUBLIC_MISSIONS}from"@/content/agi/public-missions";
import{SpecialistFlow}from"./specialist-flow";
import{trackPublicEvent}from"@/lib/analytics/events";
export function MissionSelector(){const[selected,setSelected]=useState<(typeof PUBLIC_MISSIONS)[number]["id"]>(PUBLIC_MISSIONS[0].id);const m=PUBLIC_MISSIONS.find(x=>x.id===selected)??PUBLIC_MISSIONS[0];return <div className="agi-mission-layout"><div className="mission-buttons" role="group" aria-label="Elige una necesidad">{PUBLIC_MISSIONS.map(x=><button type="button" key={x.id} className="mission-button" aria-pressed={selected===x.id} onClick={()=>{setSelected(x.id);trackPublicEvent("agi_mission_selected",{mission:x.id,funnel:"corporate"})}}>{x.label}</button>)}</div><div><p className="h-eyebrow">ASÍ PODEMOS AYUDARTE</p><h3 className="h-h3">{m.label}</h3><p className="h-copy">{m.summary}</p><SpecialistFlow specialists={m.specialists}/><p className="agi-note">Explora ejemplos de cómo distintas capacidades de IA pueden trabajar juntas para un mismo objetivo.</p></div></div>}
