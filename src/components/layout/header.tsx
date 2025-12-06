'use client';

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { BookOpen, Target, GraduationCap, User, LogOut, LogIn } from 'lucide-react';
import { Logo } from '../icons';
import Link from 'next/link';
import { Button } from '../ui/button';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useUser } from '@/firebase';
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import { useFirebase } from '@/firebase';

const navItems = [
    { href: '/', label: 'Syllabus', icon: BookOpen },
    { href: '/study-plan', label: 'Study Plan', icon: Target },
    { href: '/exam-readiness', label: 'Exam Readiness', icon: GraduationCap },
];

export function Header() {
    const pathname = usePathname();
    const { user } = useUser();
    const { app } = useFirebase();
    const auth = getAuth(app);

    const handleSignIn = async () => {
        const provider = new GoogleAuthProvider();
        try {
            await signInWithPopup(auth, provider);
        } catch (error) {
            console.error("Error signing in with Google", error);
        }
    };

    const handleSignOut = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Error signing out", error);
        }
    };

  return (
    <>
    {/* Desktop Header */}
    <header className="sticky top-0 z-30 hidden h-16 items-center gap-6 border-b bg-background px-4 md:flex sm:px-6">
        <Link href="/" className="flex items-center gap-2 font-semibold">
            <Logo className="h-7 w-7 text-primary" />
            <div className="flex flex-col items-start">
              <span className="text-lg text-primary">Calculus</span>
              <span className="text-sm font-medium text-foreground -mt-1">Conqueror</span>
            </div>
        </Link>
        <nav className="flex items-center gap-4">
            {navItems.map((item) => (
                <Button key={item.label} variant="ghost" asChild className={cn(pathname === item.href && "text-primary")}>
                    <Link href={item.href}>
                        <item.icon className="h-4 w-4 mr-2" />
                        {item.label}
                    </Link>
                </Button>
            ))}
        </nav>

      <div className="flex-1" />
      {user ? (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Avatar className="h-9 w-9 cursor-pointer">
              <AvatarImage src={user.photoURL ?? undefined} alt="User Avatar" data-ai-hint="person face" />
              <AvatarFallback><User /></AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>{user.displayName || 'My Account'}</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleSignOut}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      ) : (
        <Button onClick={handleSignIn}>
            <LogIn className="mr-2 h-4 w-4" />
            Sign In
        </Button>
      )}
    </header>

    {/* Mobile Bottom Nav */}
    <header className="fixed bottom-0 left-0 right-0 z-40 border-t bg-background md:hidden">
        <nav className="grid grid-cols-4 h-16">
            {navItems.map((item) => (
            <Link key={item.label} href={item.href} className={cn(
                "flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-primary",
                pathname === item.href && "text-primary bg-primary/10"
            )}>
                <item.icon className="h-5 w-5" />
                <span>{item.label}</span>
            </Link>
            ))}
             {user ? (
                <button onClick={handleSignOut} className="flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground">
                    <LogOut className="h-5 w-5" />
                    <span>Logout</span>
                </button>
             ) : (
                <button onClick={handleSignIn} className="flex flex-col items-center justify-center gap-1 text-xs font-medium text-muted-foreground">
                    <LogIn className="h-5 w-5" />
                    <span>Sign In</span>
                </button>
             )}
        </nav>
    </header>
    </>
  );
}
