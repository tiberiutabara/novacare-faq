import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

// TypeScript types
interface AccordionItemType {
  name: string;
  text: string;
}

interface FAQAccordionProps {
  faqs: AccordionItemType[];
}

export default function FAQAccordion({ faqs }: FAQAccordionProps) {
  return (
    <Accordion type="single" collapsible className="w-full max-w-xl mx-auto space-y-2">
      {faqs.map((faq, index) => (

        <AccordionItem value={`faq-${index}`} key={index}>

          <AccordionTrigger className="px-4 py-2 hover:bg-gray-50">
            {faq.name}
          </AccordionTrigger>

          <AccordionContent className="px-4 py-2">
            {faq.text}
          </AccordionContent>
          
        </AccordionItem>

      ))}
    </Accordion>
  );
}
