import { buyerGuides } from "@/data/editorial";
import { BuyerGuidePage } from "@/components/EditorialPage";
import { createPageMetadata } from "@/lib/seo";
const guide=buyerGuides[2];
export const metadata=createPageMetadata({title:guide.title,description:guide.intro,path:"/guides/"+guide.slug});
export default function Page(){return <BuyerGuidePage guide={guide}/>;}
