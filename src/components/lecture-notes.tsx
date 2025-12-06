'use client';

import { useState, useEffect } from 'react';
import { Loader2, BookOpenText, AlertCircle } from 'lucide-react';

export function LectureNotes({ unit }: { unit: string }) {
  const [lecture, setLecture] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchLecture() {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetch(`/lectures/lectures_unit${unit}.md`);
        if (!response.ok) {
          throw new Error(`Failed to fetch lecture: ${response.statusText}`);
        }
        const text = await response.text();
        setLecture(text);
      } catch (e: any) {
        setError(e.message);
      } finally {
        setIsLoading(false);
      }
    }

    if (unit) {
      fetchLecture();
    }
  }, [unit]);

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground text-sm">
        <Loader2 className="h-4 w-4 animate-spin" />
        <span>Loading lecture notes...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center gap-2 text-destructive text-sm">
        <AlertCircle className="h-4 w-4" />
        <span>Error loading notes: {error}</span>
      </div>
    );
  }

  if (!lecture) {
    return null;
  }

  // Very basic markdown to HTML
  const formattedLecture = lecture
    .split('---')
    .map(section => 
        section.split('\n\n').map(paragraph => {
            let p = paragraph.trim();
            p = p.replace(/^(# .*?)$/gm, '<h1 class="text-2xl font-bold mt-6 mb-3">$1</h1>');
            p = p.replace(/^## (.*?)$/gm, '<h2 class="text-xl font-semibold mt-4 mb-2">$1</h2>');
            p = p.replace(/^### (.*?)$/gm, '<h3 class="text-lg font-semibold mt-3 mb-1">$1</h3>');
            p = p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
            p = p.replace(/\*(.*?)\*/g, '<em>$1</em>');
            // Handle code blocks
            p = p.replace(/```python\n([\s\S]*?)```/g, '<pre><code class="language-python">$1</code></pre>');
            p = p.replace(/```sql\n([\s\S]*?)```/g, '<pre><code class="language-sql">$1</code></pre>');
             // Handle lists
            p = p.replace(/^\* (.*?)$/gm, '<li>$1</li>');
            p = p.replace(/(<li>.*<\/li>)/gs, '<ul>$1</ul>');


            return `<p>${p}</p>`;
        }).join('')
    ).join('<hr class="my-6 border-border" />');

  return (
    <div className="pt-4 border-t">
      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
        <BookOpenText className="h-5 w-5" />
        Lecture Notes
      </h3>
      <div 
        className="prose prose-sm dark:prose-invert max-w-none text-foreground prose-headings:text-primary prose-strong:text-accent"
        dangerouslySetInnerHTML={{ __html: formattedLecture }}
      />
    </div>
  );
}
