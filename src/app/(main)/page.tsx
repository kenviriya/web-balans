'use client';

import Link from 'next/link';
import {
  ArrowRight,
  LineChart,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import {motion} from 'motion/react';

import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const stats = [
  {
    label: 'Monthly Spend Tracked',
    value: '$12,480',
    trend: '+8.4% vs last month',
  },
  {
    label: 'Budgets On Target',
    value: '92%',
    trend: 'Aligned across 8 categories',
  },
  {
    label: 'Savings Boost',
    value: '$3,250',
    trend: 'Automatically routed to goals',
  },
];

const features = [
  {
    title: 'Adaptive Budgeting',
    description:
      'Set smart limits that flex with your lifestyle. Real-time insights keep every dollar intentional.',
    icon: LineChart,
  },
  {
    title: 'Secure Aggregation',
    description:
      'Connect all of your accounts safely and see the full picture of your finances without the stress.',
    icon: ShieldCheck,
  },
  {
    title: 'Goal Automations',
    description:
      'Automate savings, pay down debt, and celebrate milestones with purposeful nudges when you need them.',
    icon: Sparkles,
  },
];

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top,_rgba(209,250,229,0.4),_transparent_55%)] pb-24 pt-6 text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          initial={{opacity: 0, scale: 0.8, x: -120, y: -80}}
          animate={{opacity: 1, scale: 1, x: 0, y: 0}}
          transition={{duration: 1.2, ease: 'easeOut'}}
          className="absolute -left-40 top-12 h-96 w-96 rounded-full bg-primary/25 blur-[120px]"
        />
        <motion.div
          initial={{opacity: 0, scale: 0.9, x: 120, y: -60}}
          animate={{opacity: 1, scale: 1, x: 0, y: 0}}
          transition={{duration: 1.3, delay: 0.2, ease: 'anticipate'}}
          className="absolute right-20 top-0 h-[28rem] w-[28rem] rounded-full bg-secondary/70 blur-[140px]"
        />
        <motion.div
          initial={{opacity: 0, scale: 0.75}}
          animate={{opacity: 1, scale: 1.05}}
          transition={{duration: 1.6, delay: 0.4, ease: 'easeOut'}}
          className="absolute left-1/3 top-1/2 h-80 w-[32rem] -translate-y-1/2 rounded-full bg-accent/30 blur-[120px]"
        />
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-6">
        <section className="relative">
          <motion.div
            initial={{opacity: 0, y: 40}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.8, ease: 'easeOut'}}
            className="relative mx-auto flex max-w-5xl flex-col gap-14 overflow-hidden rounded-[3rem] border border-white/40 bg-white/25 p-12 text-center shadow-[0_40px_120px_-40px_rgba(6,95,70,0.35)] backdrop-blur-3xl"
          >
            <motion.span
              initial={{opacity: 0, y: -12}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.8, ease: 'easeOut', delay: 0.2}}
              className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/40 px-4 py-1 text-xs font-medium uppercase tracking-[0.22em] text-primary"
            >
              Personal Finance Tracker
            </motion.span>

            <motion.h1
              initial={{opacity: 0, y: 24}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.9, ease: 'easeOut', delay: 0.3}}
              className="text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl"
            >
              Track your money flow with calm, clarity, and confidence.
            </motion.h1>

            <motion.p
              initial={{opacity: 0, y: 28}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.9, ease: 'easeOut', delay: 0.4}}
              className="mx-auto max-w-2xl text-base text-foreground/80 sm:text-lg"
            >
              Track your expenses, manage budgets, and achieve your financial
              goals with ease.
            </motion.p>

            <motion.div
              initial={{opacity: 0, y: 32}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.9, ease: 'easeOut', delay: 0.5}}
              className="flex flex-col items-center justify-center gap-4 sm:flex-row"
            >
              <Link href="#get-started" className="inline-flex">
                <Button size="lg" className="min-w-[12rem]">
                  <span className="inline-flex items-center gap-2">
                    Start track your money
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Button>
              </Link>
              <Link href="#features" className="inline-flex">
                <Button
                  size="lg"
                  variant="ghost"
                  className="text-sm text-foreground/70"
                >
                  <span className="inline-flex items-center gap-2">
                    Explore the product
                    <Wallet className="h-4 w-4" />
                  </span>
                </Button>
              </Link>
            </motion.div>

            <div className="grid gap-6 sm:grid-cols-3">
              {stats.map(({label, value, trend}) => (
                <motion.div
                  key={label}
                  initial={{opacity: 0, y: 30}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.9, ease: 'easeOut', delay: 0.6}}
                  className="rounded-2xl border border-white/60 bg-white/40 px-6 py-4 shadow-inner shadow-primary/10 backdrop-blur-2xl"
                >
                  <p className="text-sm uppercase tracking-[0.2em] text-foreground/60">
                    {label}
                  </p>
                  <p className="mt-3 text-2xl font-semibold text-foreground">
                    {value}
                  </p>
                  <p className="text-xs font-medium text-primary/80">{trend}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        <section id="features" className="relative">
          <motion.div
            initial={{opacity: 0, y: 40}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 0.9, ease: 'easeOut'}}
            className="mx-auto grid w-full max-w-6xl gap-8 lg:grid-cols-[0.7fr_1fr]"
          >
            <Card className="border-white/50 bg-white/20 p-10 shadow-[0_30px_80px_-40px_rgba(225,29,72,0.35)]">
              <CardHeader className="space-y-4 text-left">
                <CardTitle className="text-3xl font-bold leading-tight">
                  Liquid glass insights made for modern money stories.
                </CardTitle>
                <CardDescription className="text-base text-foreground/75">
                  Seamless data, intuitive visuals, and gentle nudges to keep
                  you balanced. Balans translates your financial signals into
                  memorable, actionable moments.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-6">
                {features.map(({title, description, icon: Icon}) => (
                  <motion.div
                    key={title}
                    whileHover={{scale: 1.02, translateY: -4}}
                    className="flex flex-col gap-3 rounded-2xl border border-white/50 bg-white/30 p-6 shadow-inner shadow-primary/10 backdrop-blur-xl"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-foreground">
                      {title}
                    </h3>
                    <p className="text-sm text-foreground/75">{description}</p>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            <motion.div
              initial={{opacity: 0, scale: 0.96}}
              whileInView={{opacity: 1, scale: 1}}
              viewport={{once: true, amount: 0.3}}
              transition={{duration: 0.9, ease: 'easeOut', delay: 0.1}}
              className="grid gap-6 sm:grid-cols-2"
            >
              <motion.div
                whileHover={{y: -6}}
                className="col-span-1 flex flex-col gap-4 rounded-[2.5rem] border border-white/50 bg-white/25 p-8 shadow-[0_40px_90px_-45px_rgba(6,95,70,0.45)] backdrop-blur-3xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium uppercase tracking-[0.2em] text-primary/80">
                    Live Snapshot
                  </span>
                  <span className="rounded-full bg-accent/20 px-3 py-1 text-xs font-semibold text-accent">
                    Overspending alert
                  </span>
                </div>
                <p className="text-4xl font-bold text-foreground">$1,245</p>
                <p className="text-sm text-foreground/65">
                  Current month discretionary spend. You&apos;re 12% below your
                  target — keep the momentum!
                </p>
                <div className="mt-auto flex items-baseline justify-between rounded-2xl border border-white/50 bg-white/40 px-5 py-4 text-left shadow-inner backdrop-blur-2xl">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-foreground/60">
                      Goal Progress
                    </p>
                    <p className="text-lg font-semibold text-foreground">
                      Travel Escape
                    </p>
                  </div>
                  <p className="text-sm font-medium text-primary">72% funded</p>
                </div>
              </motion.div>

              <motion.div
                whileHover={{y: -6}}
                className="col-span-1 flex flex-col gap-6 rounded-[2.5rem] border border-white/50 bg-gradient-to-b from-white/60 via-white/30 to-white/20 p-8 shadow-[0_40px_90px_-45px_rgba(209,250,229,0.55)] backdrop-blur-3xl"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium uppercase tracking-[0.2em] text-foreground/60">
                    Forecasting
                  </span>
                  <span className="flex items-center gap-2 text-xs font-semibold text-primary">
                    <Wallet className="h-4 w-4" />
                    Balanced
                  </span>
                </div>
                <p className="text-3xl font-bold text-foreground">
                  Your budgets stay adaptive with every new transaction.
                </p>
                <p className="text-sm text-foreground/70">
                  Visualize cash flow three months ahead. Identify bottlenecks
                  before they happen, and reallocate with one tap.
                </p>
                <Button
                  variant="outline"
                  className="self-start border-white/60 bg-white/40 text-primary"
                >
                  See how it works
                </Button>
              </motion.div>
            </motion.div>
          </motion.div>
        </section>

        <section id="get-started" className="relative">
          <motion.div
            initial={{opacity: 0, y: 40}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.4}}
            transition={{duration: 0.8, ease: 'easeOut'}}
            className="relative mx-auto flex max-w-4xl flex-col items-center gap-6 overflow-hidden rounded-[2.75rem] border border-white/60 bg-white/30 px-10 py-12 text-center shadow-[0_45px_120px_-50px_rgba(6,95,70,0.55)] backdrop-blur-2xl"
          >
            <motion.div
              className="pointer-events-none absolute inset-0"
              initial={{opacity: 0}}
              whileInView={{opacity: 1}}
              transition={{duration: 1.1, ease: 'easeOut'}}
            >
              <div className="absolute -left-20 top-1/2 h-40 w-40 -translate-y-1/2 rounded-full bg-primary/20 blur-[80px]" />
              <div className="absolute right-0 top-10 h-32 w-32 rounded-full bg-accent/30 blur-[80px]" />
            </motion.div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/80">
              Ready when you are
            </p>
            <h2 className="text-3xl font-bold text-foreground sm:text-4xl">
              Design the financial life that feels like you.
            </h2>
            <p className="max-w-2xl text-base text-foreground/75">
              Join an experience that keeps your budget liquid, your goals
              vivid, and your habits aligned. Balans learns with you, not
              against you.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Button
                size="lg"
                className="min-w-[10rem] shadow-lg shadow-primary/30"
              >
                Create free account
              </Button>
              <Button
                size="lg"
                variant="ghost"
                className="min-w-[10rem] bg-white/40 text-primary hover:bg-white/60"
              >
                Book a walkthrough
              </Button>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
}
