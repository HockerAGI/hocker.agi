"use client";
import Link from "next/link";import {usePathname} from "next/navigation";
export function DesktopNav({items}:{items:readonly{href:string;label:string}[]}){
 const path=usePathname();
 return <nav className="desktop-nav" aria-label="Navegación principal">{items.map(i=><Link key={i.href} href={i.href} aria-current={path===i.href?"page":path.startsWith(i.href+"/")?"location":undefined}>{i.label}</Link>)}</nav>;
}
