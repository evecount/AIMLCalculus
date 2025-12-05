'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { assessReadiness, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { Loader2, Sparkles, CheckCircle, AlertTriangle, ShieldOff } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

const examComponents = [
  'Limits and Continuity',
  'Differentiation: Definition and Basic Derivative Rules',
  'Differentiation: Composite, Implicit, and Inverse Functions',
  'Contextual Applications of Differentiation',
  'Applying Derivatives to Analyze Functions',
  'Integration and Accumulation of Change',
  'Differential Equations',
  'Applications of Integration',
  'Parametric Equations, Polar Coordinates, and Vector-Valued Functions',
  'Infinite Sequences and Series',
];

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Assess Readiness
    </Button>
  );
}

const readinessIcons = {
  'Ready': <CheckCircle className="h-10 w-10 text-green-500" />,
  'Needs Review': <AlertTriangle className="h-10 w-10 text-yellow-500" />,
  'Not Ready': <ShieldOff className="h-10 w-10 text-red-500" />,
};

const readinessColors = {
    'Ready': 'text-green-500 border-green-500/50 bg-green-500/10',
    'Needs Review': 'text-yellow-500 border-yellow-500/50 bg-yellow-500/10',
    'Not Ready': 'text-red-500 border-red-500/50 bg-red-500/10',
}

export default function ExamReadinessPage() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(assessReadiness, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && state.message !== 'success') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
  }, [state, toast]);

  return (
    <div className="mx-auto max-w-2xl">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Exam Readiness Assessment</h1>
        <p className="text-muted-foreground">Gauge your readiness for components of the Stanford Math 51 placement exam.</p>
      </header>
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Assess Your Knowledge</CardTitle>
            <CardDescription>
              Select an exam component and describe your current understanding.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="examComponent">Exam Component</Label>
              <Select name="examComponent" required>
                <SelectTrigger id="examComponent">
                  <SelectValue placeholder="Select a component..." />
                </SelectTrigger>
                <SelectContent>
                  {examComponents.map(component => (
                    <SelectItem key={component} value={component}>{component}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="studentKnowledge">Your Knowledge</Label>
              <Textarea
                id="studentKnowledge"
                name="studentKnowledge"
                placeholder="e.g., 'I am comfortable with the power rule but struggle with the quotient rule and implicit differentiation.'"
                rows={5}
                required
              />
            </div>
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.assessment && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              Your Assessment
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className={cn(
                "flex flex-col items-center gap-4 rounded-lg border p-6",
                readinessColors[state.assessment.readinessLevel]
            )}>
              {readinessIcons[state.assessment.readinessLevel]}
              <span className="text-2xl font-bold">{state.assessment.readinessLevel}</span>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2">Recommendations</h3>
              <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
                {state.assessment.recommendations}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
