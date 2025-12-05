'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { useProgress } from '@/contexts/progress-context';
import { syllabus } from '@/lib/syllabus';
import type { Topic } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle2, ChevronRight, FileText } from 'lucide-react';
import { useState } from 'react';

function TopicDetails({ topic }: { topic: Topic }) {
  return (
    <div className="space-y-4 pt-2">
      <p className="text-muted-foreground">{topic.description}</p>
      <div className="space-y-3">
        <h4 className="font-semibold">Practice Problems</h4>
        {topic.practiceProblems.map((problem, index) => (
          <div key={index} className="flex items-start gap-3 rounded-md border p-3">
            <FileText className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-1" />
            <div className="flex-1">
              <p className="font-medium">{problem.question}</p>
              <Badge variant={
                problem.difficulty === 'Easy' ? 'secondary' :
                problem.difficulty === 'Medium' ? 'default' : 'destructive'
              } className={cn(
                problem.difficulty === 'Medium' && 'bg-accent text-accent-foreground hover:bg-accent/80'
              )}>
                {problem.difficulty}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SyllabusView() {
  const { toggleTopic, isCompleted } = useProgress();
  const [openTopic, setOpenTopic] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <header className="mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Syllabus Breakdown</h1>
          <p className="text-muted-foreground">Master every unit from the AP Calculus BC & Kaplan syllabi.</p>
        </header>
        <Accordion type="single" collapsible className="w-full space-y-4">
          {syllabus.map((unit) => (
            <AccordionItem value={unit.id} key={unit.id} className="rounded-lg border bg-card shadow-sm">
              <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                    {unit.unitNumber}
                  </div>
                  <span>{unit.title}</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="border-t">
                <div className="divide-y">
                  {unit.topics.map((topic) => (
                    <div key={topic.id} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-4 hover:bg-muted/50">
                      <Checkbox
                        id={`topic-${topic.id}`}
                        checked={isCompleted(topic.id)}
                        onCheckedChange={() => toggleTopic(topic.id)}
                        className="h-5 w-5"
                      />
                      <label htmlFor={`topic-${topic.id}`} className="cursor-pointer font-medium">
                        {topic.title}
                      </label>
                      <button
                        onClick={() => setOpenTopic(topic.id)}
                        className="flex items-center gap-1 text-sm text-primary hover:underline"
                      >
                        Details <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>

      <aside className="sticky top-20 h-fit rounded-lg border bg-card p-6 shadow-sm">
        {openTopic ? (
          (() => {
            const topic = syllabus
              .flatMap((unit) => unit.topics)
              .find((t) => t.id === openTopic);
            if (!topic) return null;
            return (
              <div className="flex flex-col">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold">{topic.title}</h3>
                    <CheckCircle2 className={cn("h-6 w-6 flex-shrink-0", isCompleted(topic.id) ? 'text-accent' : 'text-muted-foreground/50')} />
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {topic.sources.map(source => (
                    <Badge key={source} variant="outline">{source}</Badge>
                  ))}
                </div>
                <hr className="my-4" />
                <TopicDetails topic={topic} />
              </div>
            );
          })()
        ) : (
          <div className="text-center text-muted-foreground">
            <h3 className="text-lg font-semibold text-foreground">Concept Details</h3>
            <p className="mt-2">Select "Details" on any topic to see its full explanation and practice problems here.</p>
          </div>
        )}
      </aside>
    </div>
  );
}
