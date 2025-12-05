'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { generatePlan, type FormState } from './actions';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Loader2, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? <Loader2 className="animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
      Generate Plan
    </Button>
  );
}

export default function StudyPlanPage() {
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(generatePlan, initialState);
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
        <h1 className="text-3xl font-bold tracking-tight">Personalized Study Plan</h1>
        <p className="text-muted-foreground">Describe your course objectives, and our AI will craft a study plan tailored to your needs.</p>
      </header>
      <Card>
        <form action={formAction}>
          <CardHeader>
            <CardTitle>Course Objectives</CardTitle>
            <CardDescription>
              For example: "I want to focus on integration techniques and prepare for questions on series convergence for my final exam."
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              name="courseObjectives"
              placeholder="Enter your goals here..."
              rows={5}
              required
            />
          </CardContent>
          <CardFooter>
            <SubmitButton />
          </CardFooter>
        </form>
      </Card>

      {state.studyPlan && (
        <Card className="mt-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="text-accent" />
              Your Personalized Plan
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground whitespace-pre-wrap">
              {state.studyPlan}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
