'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {
  ArrowUpRight,
  BarChart3,
  CalendarRange,
  LayoutDashboard,
  PiggyBank,
  Receipt,
  Settings,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import {motion} from 'motion/react';

import {Button} from '@/components/ui/button';

const navItems = [
  {
    label: 'Overview',
    href: '/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Spending',
    href: '/dashboard/spending',
    icon: BarChart3,
  },
  {
    label: 'Budgets',
    href: '/dashboard/budgets',
    icon: Wallet,
  },
  {
    label: 'Goals',
    href: '/dashboard/goals',
    icon: PiggyBank,
  },
  {
    label: 'Bills',
    href: '/dashboard/bills',
    icon: Receipt,
  },
  {
    label: 'Planner',
    href: '/dashboard/planner',
    icon: CalendarRange,
  },
];

const supportItems = [
  {
    label: 'Security Center',
    href: '/dashboard/security',
    icon: ShieldCheck,
  },
  {
    label: 'Settings',
    href: '/dashboard/settings',
    icon: Settings,
  },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <motion.aside
      initial={{opacity: 0, x: -40}}
      animate={{opacity: 1, x: 0}}
      transition={{duration: 0.6, ease: 'easeOut'}}
      className="relative flex h-full min-h-[680px] w-full max-w-[18rem] flex-col justify-between rounded-[2.5rem] border border-white/50 bg-white/30 p-8 shadow-[0_30px_90px_-40px_rgba(6,95,70,0.45)] backdrop-blur-2xl"
    >
      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Wallet className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.22em] text-foreground/60">
              Balans
            </p>
            <p className="text-lg font-semibold text-foreground">
              Personal Finance
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/40">
              Dashboard
            </p>
            <ul className="space-y-1">
              {navItems.map(({label, href, icon: Icon}) => {
                const isActive = pathname === href;

                return (
                  <li key={label}>
                    <Link
                      href={href}
                      className={`group flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'border-primary/40 bg-primary/15 text-primary'
                          : 'text-foreground/70 hover:border-white/40 hover:bg-white/40 hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                      <ArrowUpRight className={`ml-auto h-3.5 w-3.5 transition-transform ${isActive ? 'translate-x-0 opacity-100' : 'translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100'}`} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/40">
              Support
            </p>
            <ul className="space-y-1">
              {supportItems.map(({label, href, icon: Icon}) => {
                const isActive = pathname === href;

                return (
                  <li key={label}>
                    <Link
                      href={href}
                      className={`group flex items-center gap-3 rounded-2xl border border-transparent px-4 py-3 text-sm font-medium transition-all duration-200 ${
                        isActive
                          ? 'border-secondary/40 bg-secondary/20 text-secondary-foreground'
                          : 'text-foreground/70 hover:border-white/40 hover:bg-white/40 hover:text-foreground'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{label}</span>
                      <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </nav>
      </div>

      <div className="space-y-3 rounded-2xl border border-white/40 bg-white/45 p-5 text-sm text-foreground/70 shadow-inner shadow-primary/10">
        <p className="text-xs font-medium uppercase tracking-[0.28em] text-foreground/50">
          Monthly wrap-up
        </p>
        <p className="text-sm text-foreground">
          You are on track to stay under your spending target this month. Review
          your categories to make intentional adjustments.
        </p>
        <Button variant="outline" size="sm" className="w-full border-primary/40 bg-white/70 text-primary shadow-none">
          Review report
        </Button>
      </div>
    </motion.aside>
  );
}
