'use client';

import {useMemo} from 'react';
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Flame,
  Leaf,
  PiggyBank,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import {motion} from 'motion/react';

import {DashboardSidebar} from '@/components/sidebar';
import {Button} from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

type SpendingPoint = {
  month: string;
  amount: number;
};

const spendingData: SpendingPoint[] = [
  {month: 'Mar', amount: 1820},
  {month: 'Apr', amount: 1680},
  {month: 'May', amount: 1940},
  {month: 'Jun', amount: 2120},
  {month: 'Jul', amount: 1760},
  {month: 'Aug', amount: 1580},
];

const quickStats = [
  {
    label: 'Spend this month',
    value: '$1,580',
    change: '-6.2% vs last month',
    icon: ArrowDownRight,
  },
  {
    label: 'Budget adherence',
    value: '92%',
    change: 'Holding steady',
    icon: Target,
  },
  {
    label: 'Automated savings',
    value: '$420',
    change: '+$120 this week',
    icon: PiggyBank,
  },
];

const budgetCategories = [
  {
    name: 'Essentials',
    spent: 820,
    limit: 1200,
    delta: '-8.5%',
  },
  {
    name: 'Wellness',
    spent: 240,
    limit: 400,
    delta: '+2.1%',
  },
  {
    name: 'Experiences',
    spent: 360,
    limit: 500,
    delta: '-4.0%',
  },
];

const goalProgress = [
  {
    name: 'Emergency cushion',
    saved: 6800,
    target: 10000,
  },
  {
    name: 'Europe adventure',
    saved: 3400,
    target: 5000,
  },
  {
    name: 'Student loan blitz',
    saved: 9200,
    target: 15000,
  },
];

const recentActivity = [
  {
    title: 'Trader Joes',
    amount: '-$64.30',
    description: 'Groceries • Sync via Plaid',
    time: '2h ago',
  },
  {
    title: 'SoulCycle membership',
    amount: '-$38.90',
    description: 'Wellness • Autopay',
    time: 'Yesterday',
  },
  {
    title: 'Roth IRA transfer',
    amount: '+$150.00',
    description: 'Savings automation',
    time: 'Yesterday',
  },
  {
    title: 'Spotify Family',
    amount: '-$17.99',
    description: 'Lifestyle • Subscription',
    time: 'Mon, 9:10 PM',
  },
];

const insights = [
  {
    icon: TrendingUp,
    title: 'Spending calm',
    description: 'You are pacing 12% under your target spend this month.',
  },
  {
    icon: Leaf,
    title: 'Mindful moments',
    description:
      'Your low-impact lifestyle category has held steady for 4 weeks.',
  },
  {
    icon: Sparkles,
    title: 'Celebrate small wins',
    description: 'Roundups added $48.20 to your goals in the past 7 days.',
  },
];

const chartFormatter = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

function buildSpendingChart(data: SpendingPoint[]) {
  const width = 640;
  const height = 260;
  const paddingX = 28;
  const paddingY = 28;
  const effectiveHeight = height - paddingY * 2;
  const maxValue = Math.max(...data.map(point => point.amount));
  const minValue = Math.min(...data.map(point => point.amount));
  const range = maxValue - minValue;
  const baselineY = height - paddingY;

  const yScale = (value: number) => {
    if (range === 0) {
      return baselineY - effectiveHeight / 2;
    }

    const ratio = (value - minValue) / range;
    return baselineY - ratio * effectiveHeight;
  };

  const xScale = (index: number) => {
    if (data.length === 1) return width / 2;
    const ratio = index / (data.length - 1);
    return paddingX + ratio * (width - paddingX * 2);
  };

  const points = data.map((point, index) => ({
    x: xScale(index),
    y: yScale(point.amount),
    label: point.month,
    raw: point.amount,
  }));

  const linePath = points
    .map((point, index) => `${index === 0 ? 'M' : 'L'}${point.x},${point.y}`)
    .join(' ');

  const areaPath = `${linePath} L${points[points.length - 1].x},${baselineY} L${points[0].x},${baselineY} Z`;

  const yTicks = [1, 0.66, 0.33, 0].map(weight => {
    const value = minValue + range * weight;
    return {
      value: Math.round(value / 10) * 10,
      y: yScale(value),
    };
  });

  return {
    dimensions: {width, height},
    baselineY,
    maxValue,
    minValue,
    linePath,
    areaPath,
    points,
    yTicks,
  };
}

const spendingChart = buildSpendingChart(spendingData);

export default function DashboardPage() {
  const motionDelays = useMemo(() => quickStats.map((_, index) => index * 0.1), []);

  return (
    <main className="relative min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(110,231,183,0.35),_transparent_55%)] pb-20 pt-10 text-foreground">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <motion.div
          initial={{opacity: 0, scale: 0.75, x: -160, y: -120}}
          animate={{opacity: 1, scale: 1, x: 0, y: 0}}
          transition={{duration: 1.1, ease: 'easeOut'}}
          className="absolute -left-52 top-24 h-[28rem] w-[28rem] rounded-full bg-primary/25 blur-[140px]"
        />
        <motion.div
          initial={{opacity: 0, scale: 0.8, x: 120, y: -60}}
          animate={{opacity: 1, scale: 1, x: 0, y: 0}}
          transition={{duration: 1.3, delay: 0.2, ease: 'anticipate'}}
          className="absolute right-10 top-20 h-[30rem] w-[30rem] rounded-full bg-secondary/60 blur-[180px]"
        />
        <motion.div
          initial={{opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1.05}}
          transition={{duration: 1.4, delay: 0.4, ease: 'easeOut'}}
          className="absolute left-1/2 top-1/2 h-96 w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/25 blur-[140px]"
        />
      </div>

      <div className="mx-auto flex w-full max-w-7xl flex-col gap-10 px-6 lg:flex-row">
        <div className="mx-auto w-full max-w-sm lg:mx-0 lg:w-auto">
          <DashboardSidebar />
        </div>

        <section className="flex flex-1 flex-col gap-8 pb-8">
          <motion.header
            initial={{opacity: 0, y: 24}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.7, ease: 'easeOut'}}
            className="flex flex-col gap-6 rounded-[2.5rem] border border-white/40 bg-white/35 px-10 py-8 shadow-[0_40px_120px_-50px_rgba(6,95,70,0.30)] backdrop-blur-2xl"
          >
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary">
                  Welcome back
                </p>
                <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
                  Here is a mindful look at your money today.
                </h1>
                <p className="text-sm text-foreground/70">
                  Keep navigating with intention — Balans highlights trends so
                  you can focus on what matters most.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <Button size="lg" className="min-w-[10rem]">
                  Add transaction
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button variant="ghost" className="text-foreground/70">
                  Generate report
                </Button>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {quickStats.map(({label, value, change, icon: Icon}, index) => (
                <motion.div
                  key={label}
                  initial={{opacity: 0, y: 24}}
                  animate={{opacity: 1, y: 0}}
                  transition={{duration: 0.6, ease: 'easeOut', delay: 0.2 + motionDelays[index]}}
                  className="flex flex-col gap-3 rounded-2xl border border-white/50 bg-white/45 p-5 shadow-inner shadow-primary/10 backdrop-blur-xl"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-foreground/50">
                    {label}
                  </p>
                  <p className="text-2xl font-semibold text-foreground">{value}</p>
                  <p className="text-xs font-medium text-primary/80">{change}</p>
                </motion.div>
              ))}
            </div>
          </motion.header>

          <motion.section
            initial={{opacity: 0, y: 32}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, ease: 'easeOut'}}
          >
            <Card className="border-white/50 bg-white/35 p-0">
              <CardHeader className="flex flex-col gap-6 p-8 pb-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl">Spending flow</CardTitle>
                    <CardDescription className="text-sm text-foreground/70">
                      Visualize your monthly spending rhythm, powered by
                      automations and mindful categories.
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-3 rounded-full border border-white/40 bg-white/45 px-4 py-2 text-xs font-medium uppercase tracking-[0.3em] text-foreground/60">
                    August 2024
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-6">
                <div className="grid gap-6 md:grid-cols-[1fr_auto]">
                  <div className="relative">
                    <motion.svg
                      viewBox={`0 0 ${spendingChart.dimensions.width} ${spendingChart.dimensions.height}`}
                      className="h-64 w-full"
                      initial={{opacity: 0, translateY: 16}}
                      animate={{opacity: 1, translateY: 0}}
                      transition={{duration: 0.8, ease: 'easeOut'}}
                    >
                      <defs>
                        <linearGradient id="spendingGradient" x1="0" x2="0" y1="0" y2="1">
                          <stop offset="0%" stopColor="rgba(16, 185, 129, 0.65)" />
                          <stop offset="100%" stopColor="rgba(16, 185, 129, 0.05)" />
                        </linearGradient>
                      </defs>

                      {spendingChart.yTicks.map(({value, y}) => (
                        <g key={`${value}-${y}`}>
                          <line
                            x1={0}
                            x2={spendingChart.dimensions.width}
                            y1={y}
                            y2={y}
                            stroke="rgba(45, 212, 191, 0.12)"
                            strokeDasharray="6 6"
                          />
                          <text
                            x={12}
                            y={y - 8}
                            fill="rgba(13, 148, 136, 0.55)"
                            fontSize={11}
                            fontWeight={600}
                          >
                            {chartFormatter.format(value)}
                          </text>
                        </g>
                      ))}

                      <motion.path
                        d={spendingChart.areaPath}
                        fill="url(#spendingGradient)"
                        initial={{opacity: 0}}
                        animate={{opacity: 1}}
                        transition={{duration: 0.8, delay: 0.2, ease: 'easeOut'}}
                      />
                      <motion.path
                        d={spendingChart.linePath}
                        fill="none"
                        stroke="rgba(6, 95, 70, 0.9)"
                        strokeWidth={3}
                        strokeLinecap="round"
                        initial={{pathLength: 0}}
                        animate={{pathLength: 1}}
                        transition={{duration: 1.1, ease: 'easeInOut'}}
                      />

                      {spendingChart.points.map((point, index) => (
                        <motion.g key={point.label} initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.35 + index * 0.05}}>
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r={6.5}
                            fill="white"
                            stroke="rgba(6, 95, 70, 0.35)"
                            strokeWidth={2}
                          />
                          <circle
                            cx={point.x}
                            cy={point.y}
                            r={3.5}
                            fill="rgba(5, 150, 105, 0.9)"
                          />
                        </motion.g>
                      ))}
                    </motion.svg>

                    <div className="grid grid-cols-6 gap-2 text-xs font-medium text-foreground/60">
                      {spendingChart.points.map(point => (
                        <span key={point.label} className="text-center uppercase tracking-[0.25em]">
                          {point.label}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col gap-4 rounded-2xl border border-white/40 bg-white/50 p-5 text-sm text-foreground/80">
                    <div className="space-y-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-foreground/50">
                        Spotlight
                      </p>
                      <p className="text-2xl font-semibold text-foreground">
                        {chartFormatter.format(spendingData[spendingData.length - 1].amount)}
                      </p>
                      <p className="text-xs text-primary/80">
                        -$180 compared to last month
                      </p>
                    </div>
                    <div className="space-y-3">
                      {insights.map(({icon: Icon, title, description}) => (
                        <div
                          key={title}
                          className="flex items-start gap-3 rounded-xl border border-white/40 bg-white/55 p-3"
                        >
                          <span className="mt-1 inline-flex h-8 w-8 items-center justify-center rounded-xl bg-primary/15 text-primary">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="space-y-1">
                            <p className="text-sm font-semibold text-foreground">{title}</p>
                            <p className="text-xs text-foreground/65">{description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.section>

          <motion.section
            initial={{opacity: 0, y: 34}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, ease: 'easeOut', delay: 0.1}}
            className="grid gap-6 lg:grid-cols-2 xl:grid-cols-[1.2fr_0.8fr]"
          >
            <Card className="border-white/40 bg-white/35">
              <CardHeader>
                <CardTitle>Budgets pulse</CardTitle>
                <CardDescription className="text-sm text-foreground/70">
                  Glide through categories and keep every dollar purposeful.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                {budgetCategories.map(({name, spent, limit, delta}) => {
                  const progress = Math.min(spent / limit, 1);

                  return (
                    <div
                      key={name}
                      className="space-y-3 rounded-2xl border border-white/50 bg-white/50 p-4"
                    >
                      <div className="flex items-center justify-between text-sm font-medium text-foreground">
                        <p>{name}</p>
                        <span className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
                          delta.startsWith('-')
                            ? 'bg-emerald-100/50 text-primary'
                            : 'bg-rose-100/60 text-rose-600'
                        }`}>
                          {delta}
                          {delta.startsWith('-') ? (
                            <ArrowDownRight className="h-3 w-3" />
                          ) : (
                            <ArrowUpRight className="h-3 w-3" />
                          )}
                        </span>
                      </div>
                      <div className="flex items-baseline justify-between text-xs text-foreground/60">
                        <span>{chartFormatter.format(spent)}</span>
                        <span>Target {chartFormatter.format(limit)}</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-white/50">
                        <motion.div
                          initial={{scaleX: 0}}
                          whileInView={{scaleX: progress}}
                          viewport={{once: true}}
                          transition={{duration: 0.8, ease: 'easeOut'}}
                          className="h-full origin-left rounded-full bg-gradient-to-r from-primary via-emerald-400 to-emerald-300"
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="border-white/40 bg-white/35">
              <CardHeader>
                <CardTitle>Goals in motion</CardTitle>
                <CardDescription className="text-sm text-foreground/70">
                  Watch your focused intentions compound into momentum.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {goalProgress.map(({name, saved, target}) => {
                  const progress = Math.min(saved / target, 1);

                  return (
                    <div
                      key={name}
                      className="space-y-3 rounded-2xl border border-white/50 bg-white/50 p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-foreground">{name}</p>
                          <p className="text-xs text-foreground/60">
                            {chartFormatter.format(saved)} saved of{' '}
                            {chartFormatter.format(target)} target
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-primary/15 px-3 py-1 text-xs font-semibold text-primary">
                          <Flame className="h-3.5 w-3.5" />
                          Momentum
                        </span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-white/55">
                        <motion.div
                          initial={{scaleX: 0}}
                          whileInView={{scaleX: progress}}
                          viewport={{once: true}}
                          transition={{duration: 0.8, ease: 'easeOut'}}
                          className="h-full origin-left rounded-full bg-gradient-to-r from-emerald-500 via-primary to-primary/80"
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </motion.section>

          <motion.section
            initial={{opacity: 0, y: 34}}
            animate={{opacity: 1, y: 0}}
            transition={{duration: 0.75, ease: 'easeOut', delay: 0.2}}
          >
            <Card className="border-white/40 bg-white/35">
              <CardHeader>
                <CardTitle>Latest activity</CardTitle>
                <CardDescription className="text-sm text-foreground/70">
                  Real-time sync keeps your timeline breathing with clarity.
                </CardDescription>
              </CardHeader>
              <CardContent className="divide-y divide-white/40">
                {recentActivity.map(({title, amount, description, time}) => (
                  <div
                    key={`${title}-${time}`}
                    className="flex flex-wrap items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-sm font-semibold text-foreground">{title}</p>
                      <p className="text-xs text-foreground/60">{description}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-sm font-semibold text-foreground">
                      <span>{amount}</span>
                      <span className="text-xs font-medium text-foreground/50">{time}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </motion.section>
        </section>
      </div>
    </main>
  );
}
