'use client';

import { BookOpenText } from 'lucide-react';
import type { Topic } from '@/lib/types';

// Very basic markdown to HTML parser
function parseMarkdown(markdown: string) {
    if (!markdown) return '';
    
    let content = markdown.trim();
    
    // Process paragraphs and line breaks
    const paragraphs = content.split('\n\n').map(paragraph => {
        let p = paragraph.trim();

        // Handle various list formats
        if (p.match(/^(\* |1\. )/m)) {
            const listItems = p.split('\n').map(item => {
                const listItemContent = item.replace(/^(\* |1\. )/, '').trim();
                return `<li>${listItemContent}</li>`;
            }).join('');
            
            if (p.startsWith('1. ')) {
                return `<ol class="list-decimal list-inside space-y-2 my-4">${listItems}</ol>`;
            }
            return `<ul class="list-disc list-inside space-y-2 my-4">${listItems}</ul>`;
        }

        // Replace markdown syntax with HTML tags
        p = p.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2" class="my-4 rounded-md shadow-md" />');
        p = p.replace(/^# (.*?)$/gm, '<h1 class="text-3xl font-bold mt-6 mb-3">$1</h1>');
        p = p.replace(/^## (.*?)$/gm, '<h2 class="text-2xl font-semibold mt-5 mb-2">$1</h2>');
        p = p.replace(/^### (.*?)$/gm, '<h3 class="text-xl font-semibold mt-4 mb-1">$1</h3>');
        p = p.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        p = p.replace(/\*(.*?)\*/g, '<em>$1</em>');
        
        // Handle code blocks
        p = p.replace(/```python\n([\s\S]*?)```/g, '<pre><code class="language-python">$1</code></pre>');
        p = p.replace(/```sql\n([\s\S]*?)```/g, '<pre><code class="language-sql">$1</code></pre>');
        p = p.replace(/`(.*?)`/g, '<code class="px-1 py-0.5 bg-muted rounded-sm font-mono text-sm text-accent">$1</code>');

        // Handle tables
        p = p.replace(/\|(.*?)\|\n\|(.*)\|\n((?:\|.*\|\n?)*)/g, (match, header, separator, rows) => {
            const headerRow = `<thead><tr class="border-b">${header.split('|').slice(1,-1).map(h => `<th class="p-2 text-left font-semibold">${h.trim()}</th>`).join('')}</tr></thead>`;
            const bodyRows = `<tbody>${rows.split('\n').filter(r => r.trim()).map(row => `<tr class="border-b">${row.split('|').slice(1,-1).map(c => `<td class="p-2">${c.trim()}</td>`).join('')}</tr>`).join('')}</tbody>`;
            return `<table class="w-full my-4 border-collapse border">${headerRow}${bodyRows}</table>`;
        });
        
        // Avoid wrapping elements that are already block-level
        if (p.startsWith('<') && p.endsWith('>')) {
            return p;
        }

        return `<p class="mb-4">${p}</p>`;
    }).join('');

    return paragraphs;
}


export function LectureNotes({ topic }: { topic: Topic }) {
  if (!topic.lecture) {
    return null;
  }

  const formattedLecture = parseMarkdown(topic.lecture);

  return (
    <div className="pt-4 border-t">
      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
        <BookOpenText className="h-5 w-5" />
        Lecture Notes
      </h3>
      <div 
        className="prose prose-sm dark:prose-invert max-w-none text-foreground prose-headings:text-primary prose-strong:text-accent prose-code:text-accent"
        dangerouslySetInnerHTML={{ __html: formattedLecture }}
      />
    </div>
  );
}
