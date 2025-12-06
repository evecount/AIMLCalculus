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
import { CheckCircle2, ChevronRight, FileText, BookOpen, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { generateLecture } from '@/app/actions';
import { Separator } from './ui/separator';
import { Skeleton } from './ui/skeleton';

function TopicDetails({ topic }: { topic: Topic }) {
  const [lecture, setLecture] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGetLecture = async () => {
    setIsLoading(true);
    setError(null);
    setLecture(null);
    const result = await generateLecture({
      topicTitle: topic.title,
      topicDescription: topic.description,
    });
    if (result.success) {
      setLecture(result.lecture!);
    } else {
      setError(result.error!);
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-4 pt-2">
      <p className="text-muted-foreground">{topic.description}</p>
      
      <Button onClick={handleGetLecture} disabled={isLoading}>
        {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
            <BookOpen className="mr-2 h-4 w-4" />
        )}
        Request Lecture from Professor
      </Button>

      {isLoading && (
          <div className="space-y-2 pt-4">
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-1/2" />
          </div>
      )}

      {error && <p className="text-destructive">{error}</p>}
      
      {lecture && (
        <div className="pt-4">
            <h3 className="font-semibold text-lg mb-2">Professor's Lecture</h3>
             <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {lecture}
            </div>
        </div>
      )}

      <Separator className="my-6" />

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
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  return (
    <div>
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
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedTopic(topic)}
                      className="flex items-center gap-1 text-sm text-primary hover:underline"
                    >
                      Details <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <Dialog open={!!selectedTopic} onOpenChange={(isOpen) => !isOpen && setSelectedTopic(null)}>
        <DialogContent className="sm:max-w-[625px]">
          {selectedTopic && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-start justify-between gap-4 pr-10">
                  <span className='text-xl font-bold'>{selectedTopic.title}</span>
                   <CheckCircle2 className={cn("h-6 w-6 flex-shrink-0", isCompleted(selectedTopic.id) ? 'text-accent' : 'text-muted-foreground/50')} />
                </DialogTitle>
                 <div className="mt-2 flex flex-wrap gap-2">
                  {selectedTopic.sources.map(source => (
                    <Badge key={source} variant="outline">{source}</Badge>
                  ))}
                </div>
              </DialogHeader>
              <div className="max-h-[70vh] overflow-y-auto pr-4">
                <TopicDetails topic={selectedTopic} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
