"use client";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { qa } from "@/lib/data";

export function AskMe() {
  return (
    <section id="about" className="border-t py-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.7 }}
        className="container grid gap-10 md:grid-cols-[1fr_2fr]"
      >
        <div>
          <h2 className="text-3xl font-bold sm:text-4xl">Ask me anything</h2>
          <p className="mt-3 max-w-xs text-muted-foreground">Pick a question and I’ll answer it, the way I would across a table.</p>
        </div>
        <Tabs defaultValue="0">
          <TabsList aria-label="Questions">
            {qa.map((x, i) => <TabsTrigger key={x.q} value={String(i)}>{x.q}</TabsTrigger>)}
          </TabsList>
          {qa.map((x, i) => (
            <TabsContent key={x.q} value={String(i)}>
              <Card className="min-h-36 p-6 text-lg leading-relaxed sm:p-8 sm:text-xl">{x.a}</Card>
            </TabsContent>
          ))}
        </Tabs>
      </motion.div>
    </section>
  );
}
