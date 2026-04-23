import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeader } from "@/components/ui/section-header";
import { homeFaq } from "@/lib/home-content";

export function HomeFaq() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <SectionHeader
        title="Häufig gestellte Fragen"
        subtitle="Antworten auf die wichtigsten Fragen rund um Kosten, Dauer und Ablauf."
        centered
      />
      <Accordion multiple={false} className="w-full">
        {homeFaq.map((item, i) => (
          <AccordionItem key={item.question} value={`item-${i}`}>
            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
