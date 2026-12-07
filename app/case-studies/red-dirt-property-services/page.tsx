import { caseStudies } from "@/data/editorial";
import { CaseStudyPage } from "@/components/EditorialPage";
import { createPageMetadata } from "@/lib/seo";
const study=caseStudies[3];
export const metadata=createPageMetadata({title:study.title,description:study.intro,path:"/case-studies/"+study.slug});
export default function Page(){return <CaseStudyPage study={study}/>;}
