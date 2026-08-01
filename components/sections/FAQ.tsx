"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import { FadeUp } from "@/components/ui/RevealText";
import { FAQ } from "@/data/content";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/Accordion";
import FAQDiagram from "@/components/ui/FAQDiagram";
import SectionBackground from "@/components/ui/SectionBackground";

export default function FAQSection() {
  return (
    <section id="faq" className="section-pad relative">
      <SectionBackground variant="network" />
      <div className="container-px mx-auto max-w-[900px]">
        <SectionHeading
          tag="Block 11 · Frequently asked"
          title="The questions people actually ask"
          align="center"
          lede="Straightforward answers to the things that trip people up most when comparing consensus designs."
        />

        <FadeUp delay={0.1}>
          <Accordion type="single" collapsible className="mt-12 space-y-3">
            {FAQ.map((item, i) => (
              <AccordionItem key={i} value={`item-${i}`}>
                <AccordionTrigger>{item.q}</AccordionTrigger>
                <AccordionContent>
                  {item.a}
                  <FAQDiagram index={i} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeUp>
      </div>
    </section>
  );
}
