'use client';

import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { Separator } from '@/components/ui/separator';
import { Progress } from "@/components/ui/progress";
import { useProgress } from '@/contexts/progress-context';
import { cn } from '@/lib/utils';
import { BookOpen, Target, GraduationCap, BarChart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export function SidebarNav() {
  const pathname = usePathname();
  const { completedCount, totalTopics } = useProgress();
  const progressPercentage = totalTopics > 0 ? (completedCount / totalTopics) * 100 : 0;


  const menuItems = [
    { href: '/', label: 'Syllabus', icon: BookOpen },
    { href: '/study-plan', label: 'Study Plan', icon: Target },
    { href: '/exam-readiness', label: 'Exam Readiness', icon: GraduationCap },
  ];

  return (
      <Sidebar>
        <SidebarHeader>
          <Button variant="ghost" className="h-auto w-full justify-start gap-3 p-2 text-base font-semibold">
            <Logo className="h-7 w-7 text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-lg text-primary">Calculus</span>
              <span className="text-sm font-medium text-foreground -mt-1">Conqueror</span>
            </div>
          </Button>
        </SidebarHeader>

        <SidebarContent className="p-2">
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.label}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link href={item.href}>
                      <item.icon />
                      <span>{item.label}</span>
                    </Link>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>

        <SidebarFooter className='p-4'>
            <Separator className="my-2" />
            <div className="flex flex-col gap-2">
                <div className='flex justify-between items-center text-sm'>
                    <h3 className="font-semibold flex items-center gap-2"><BarChart className='h-4 w-4' />Progress</h3>
                    <span className="text-muted-foreground">{completedCount} / {totalTopics}</span>
                </div>
                <Progress value={progressPercentage} className="h-2 [&>div]:bg-accent" />
                <span className="text-xs text-muted-foreground text-center">You've conquered {Math.round(progressPercentage)}% of topics!</span>
            </div>
        </SidebarFooter>
      </Sidebar>
  );
}
