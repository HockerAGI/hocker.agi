import{SOLUTION_TERRITORIES}from"@/content/solutions/solutions";
import{SERVICES}from"@/content/solutions/services";
import{TextLink}from"@/components/ui/text-link";
export function SolutionTerritories({expanded=false}:{expanded?:boolean}){
 return <div className="territory-grid">{SOLUTION_TERRITORIES.map((s,i)=><article className="territory" id={s.id} key={s.id}><small>0{i+1}</small><h3 className="h-h3">{s.title}</h3><p>{s.outcome}</p>{expanded?<ul className="service-directory">{SERVICES.filter(service=>s.services.some(slug=>slug===service.slug)).map(service=><li key={service.slug}><TextLink href={"/soluciones/"+service.slug}>{service.title}</TextLink><p>{service.summary}</p></li>)}</ul>:<TextLink href={s.href}>Explorar {s.title.toLowerCase()}</TextLink>}</article>)}</div>;
}
