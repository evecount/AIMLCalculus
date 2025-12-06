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
import type { PracticeProblem, Topic } from '@/lib/types';
import { cn } from '@/lib/utils';
import { CheckCircle2, ChevronRight, FileText, BookOpen, BrainCircuit, MessageSquareQuote, Lightbulb, GraduationCap, Code2, Database, BookCopy } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';


function PracticeProblemView({ problem, index }: { problem: PracticeProblem, index: number }) {
  const [showAnswer, setShowAnswer] = useState(false);

  return (
    <div key={index} className="flex items-start gap-3 rounded-md border p-3">
      <FileText className="h-5 w-5 flex-shrink-0 text-muted-foreground mt-1" />
      <div className="flex-1">
        <p className="font-medium text-sm">{problem.question}</p>
        <div className="mt-2 flex items-center gap-2">
            <Badge variant={
            problem.difficulty === 'Easy' ? 'secondary' :
            problem.difficulty === 'Medium' ? 'default' : 'destructive'
            } className={cn(
            "text-xs",
            problem.difficulty === 'Medium' && 'bg-accent text-accent-foreground hover:bg-accent/80'
            )}>
            {problem.difficulty}
            </Badge>
            <Button variant="link" size="sm" className="h-auto p-0 text-xs" onClick={() => setShowAnswer(!showAnswer)}>
                {showAnswer ? 'Hide' : 'Show'} Answer
            </Button>
        </div>
        {showAnswer && (
          <div className="mt-2 text-xs text-green-400 p-2 bg-green-950 rounded-md flex items-start gap-2">
            <Lightbulb className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <span className="flex-1">{problem.answer}</span>
          </div>
        )}
      </div>
    </div>
  );
}

function parseContent(content: string) {
    if (!content) return '';
    
    let parsedContent = content;

    // Handle code blocks first to avoid conflicts with other syntax
    parsedContent = parsedContent.replace(/```(python|sql|)\n([\s\S]*?)```/g, (match, lang, code) => {
        const language = lang || 'shell';
        return `<pre class="bg-card-foreground/5 p-3 rounded-md my-4 overflow-x-auto"><code class="language-${language} text-sm font-mono">${code.trim()}</code></pre>`;
    });

    parsedContent = parsedContent.split('\n').map((line, index) => {
        if (line.trim().startsWith('<pre')) return line; // Don't wrap preformatted code
        // This is a very basic parser, can be expanded
        line = line.replace(/`(.*?)`/g, '<code class="px-1 py-0.5 bg-muted rounded-sm font-mono text-sm text-accent">$1</code>');
        line = line.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        return `<p class="mb-2 last:mb-0">${line}</p>`;
    }).join('');

    return parsedContent;
}

function TopicDetails({ topic }: { topic: Topic }) {
  return (
    <Tabs defaultValue="math" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="math"><BookCopy className="mr-2 h-4 w-4"/>The Math</TabsTrigger>
        <TabsTrigger value="code" disabled={!topic.pythonImplementation}><Code2 className="mr-2 h-4 w-4"/>The Code</TabsTrigger>
        <TabsTrigger value="data" disabled={!topic.sqlContext}><Database className="mr-2 h-4 w-4"/>The Data</TabsTrigger>
      </TabsList>
      <TabsContent value="math" className="mt-4 space-y-6">
        <div className="rounded-lg border bg-card-foreground/5 p-4">
          <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
              <GraduationCap className="h-5 w-5" />
              The Academic Standard
          </h4>
          <div className="text-muted-foreground text-sm prose prose-sm dark:prose-invert max-w-none prose-code:text-accent" dangerouslySetInnerHTML={{ __html: parseContent(topic.academicStandard) }} />
        </div>

        <div className="rounded-lg border bg-card-foreground/5 p-4">
          <h4 className="font-semibold text-accent mb-2 flex items-center gap-2">
              <BrainCircuit className="h-5 w-5" />
              The Engineer's Translation
          </h4>
          <div className="text-muted-foreground text-sm prose prose-sm dark:prose-invert max-w-none prose-code:text-accent" dangerouslySetInnerHTML={{ __html: parseContent(topic.engineersTranslation) }} />
        </div>

        {topic.lecture && (
            <div className="pt-4 border-t">
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5" />
                Lecture Notes
            </h3>
            <div 
                className="prose prose-sm dark:prose-invert max-w-none text-foreground prose-headings:text-primary prose-strong:text-accent prose-code:text-accent"
                dangerouslySetInnerHTML={{ __html: parseContent(topic.lecture) }}
            />
            </div>
        )}
        
        {topic.practiceProblems.length > 0 && (
          <div className="space-y-3 pt-4 border-t">
            <h4 className="font-semibold">Practice Problems</h4>
            {topic.practiceProblems.map((problem, index) => (
              <PracticeProblemView key={index} problem={problem} index={index} />
            ))}
          </div>
        )}

      </TabsContent>
      <TabsContent value="code" className="mt-4">
        {topic.pythonImplementation && (
             <div className="rounded-lg border bg-card-foreground/5 p-4">
                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Code2 className="h-5 w-5" />
                    Python Implementation
                </h4>
                <div className="text-muted-foreground text-sm prose prose-sm dark:prose-invert max-w-none prose-code:text-accent" dangerouslySetInnerHTML={{ __html: parseContent(topic.pythonImplementation) }} />
            </div>
        )}
      </TabsContent>
      <TabsContent value="data" className="mt-4">
        {topic.sqlContext && (
             <div className="rounded-lg border bg-card-foreground/5 p-4">
                <h4 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <Database className="h-5 w-5" />
                    SQL Context
                </h4>
                <div className="text-muted-foreground text-sm prose prose-sm dark:prose-invert max-w-none prose-code:text-accent" dangerouslySetInnerHTML={{ __html: parseContent(topic.sqlContext) }} />
            </div>
        )}
      </TabsContent>
    </Tabs>
  );
}


export default function SyllabusView() {
  const { toggleTopic, isCompleted } = useProgress();
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(null);

  return (
    <div>
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Julius</h1>
        <p className="text-muted-foreground">Mastering calculus by building the tools to teach it, with a focus on AI/ML applications.</p>
      </header>
      <Accordion type="single" collapsible className="w-full space-y-4">
        {syllabus.map((unit) => (
          <AccordionItem value={unit.id} key={unit.id} className="rounded-lg border bg-card shadow-sm">
            <AccordionTrigger className="p-6 text-lg font-semibold hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                  {unit.unitNumber}
                </div>
                <span>{unit.title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent className="border-t">
              <div className="divide-y">
                {unit.topics.map((topic) => (
                  <Dialog key={topic.id} onOpenChange={(isOpen) => {
                    if (isOpen) setSelectedTopic(topic);
                    else setSelectedTopic(null);
                  }}>
                    <DialogTrigger asChild>
                        <div className="grid grid-cols-[auto_1fr] items-center gap-4 p-4 hover:bg-muted/50 cursor-pointer" role="button">
                            <Checkbox
                                id={`topic-${topic.id}`}
                                checked={isCompleted(topic.id)}
                                onCheckedChange={(e) => {
                                    // Need to stop propagation to prevent the dialog from opening when checkbox is clicked
                                    e.stopPropagation();
                                    toggleTopic(topic.id);
                                }}
                                onClick={(e) => e.stopPropagation()}
                                className="h-5 w-5"
                            />
                            <div className="flex justify-between items-center">
                                <span className="font-medium text-sm">{topic.title}</span>
                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            </div>
                        </div>
                    </DialogTrigger>
                  </Dialog>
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
                   <Checkbox
                      id={`dialog-topic-${selectedTopic.id}`}
                      checked={isCompleted(selectedTopic.id)}
                      onCheckedChange={() => toggleTopic(selectedTopic.id)}
                      className="h-6 w-6"
                    />
                </DialogTitle>
                 <div className="mt-2 flex flex-wrap gap-2">
                  {selectedTopic.sources.map(source => (
                    <Badge key={source} variant="outline">{source}</Badge>
                  ))}
                </div>
              </DialogHeader>
              <div className="max-h-[70vh] overflow-y-auto pr-6 -mr-6">
                <TopicDetails topic={selectedTopic} />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
