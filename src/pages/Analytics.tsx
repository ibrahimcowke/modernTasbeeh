import React from 'react';
import { motion } from 'framer-motion';
import { useTasbeehStore } from '../store/tasbeehStore';
import { useTheme } from '../themes/ThemeProvider';
import { ArrowLeft, BarChart3, TrendingUp, Calendar, Zap, Award, Download } from 'lucide-react';
import { CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, XAxis } from 'recharts';

interface AnalyticsProps {
    onClose: () => void;
}

export const Analytics: React.FC<AnalyticsProps> = ({ onClose }) => {
    const { lifetimeTotal, sessionTotal, history } = useTasbeehStore();
    const { activeTheme } = useTheme();

    // Mock data for the chart (would normally be derived from history)
    const data = [
        { day: 'Mon', count: 150 },
        { day: 'Tue', count: 320 },
        { day: 'Wed', count: 450 },
        { day: 'Thu', count: 280 },
        { day: 'Fri', count: 600 },
        { day: 'Sat', count: 400 },
        { day: 'Sun', count: 350 },
    ];

    const stats = [
        { label: 'Today', value: sessionTotal, icon: Zap },
        { label: 'Streak', value: '12 Days', icon: TrendingUp },
        { label: 'Best Day', value: 850, icon: Award },
        { label: 'Total', value: lifetimeTotal, icon: Calendar },
    ];

    return (
        <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 z-50 bg-[#0a0a0a] rounded-t-[2.5rem] border-t border-white/10 max-h-[90vh] flex flex-col shadow-2xl"
        >
            <header className="relative z-10 flex items-center justify-between p-5 border-b border-white/5">
                <button onClick={onClose} className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                    <ArrowLeft className="w-5 h-5 text-white/70" />
                </button>
                <h2 className="text-xl font-bold tracking-tight">Insights</h2>
                <div className="w-10" />
            </header>

            <div className="flex-1 overflow-y-auto px-6 space-y-8 pb-32">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    {stats.map((stat, i) => (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            key={stat.label}
                            className="p-6 rounded-[2rem] bg-white/[0.03] border border-white/5 flex flex-col items-center"
                        >
                            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4">
                                <stat.icon className="w-5 h-5 opacity-60" style={{ color: i % 2 === 0 ? '#fde047' : '#84cc16' }} />
                            </div>
                            <p className="text-3xl font-black tabular-nums mb-1">{stat.value}</p>
                            <p className="text-[9px] uppercase font-black tracking-[0.3em] text-white/20 whitespace-nowrap">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Chart Section */}
                <section className="p-8 rounded-[2.5rem] bg-white/[0.03] border border-white/5">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="w-8 h-8 rounded-lg bg-[#fde047]/10 flex items-center justify-center">
                            <BarChart3 className="w-4 h-4 text-[#fde047]" />
                        </div>
                        <h3 className="text-[10px] uppercase font-black tracking-[0.3em] text-white/50">Performance Graph</h3>
                    </div>

                    <div className="h-64 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data}>
                                <defs>
                                    <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#fde047" stopOpacity={0.4} />
                                        <stop offset="95%" stopColor="#84cc16" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.03)" />
                                <XAxis
                                    dataKey="day"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{ fill: 'rgba(255,255,255,0.2)', fontSize: 9, fontWeight: 900 }}
                                />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: 'rgba(15,15,15,0.9)',
                                        backdropFilter: 'blur(20px)',
                                        border: '1px solid rgba(255,255,255,0.1)',
                                        borderRadius: '16px',
                                        fontSize: '11px',
                                        fontWeight: 900,
                                        color: '#fff'
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="count"
                                    stroke="url(#colorCount)"
                                    strokeWidth={4}
                                    fillOpacity={1}
                                    fill="url(#colorCount)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </section>

                {/* Lifetime Goal */}
                <section className="p-6 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-[10px] uppercase font-bold tracking-[0.2em] opacity-50 mb-4">Milestone Progress</p>
                        <div className="flex items-end justify-between mb-2">
                            <span className="text-4xl font-black">10K</span>
                            <span className="text-[10px] opacity-40 uppercase font-bold">{Math.round((lifetimeTotal / 10000) * 100)}% to Goal</span>
                        </div>
                        <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(lifetimeTotal / 10000) * 100}% ` }}
                                className="h-full bg-primary"
                                style={{ backgroundColor: activeTheme.colors.primary }}
                            />
                        </div>
                    </div>
                    {/* Decorative Symbol */}
                    <div className="absolute -bottom-10 -right-10 opacity-5 scale-150">
                        <Award className="w-40 h-40" />
                    </div>
                </section>

                {/* Data Export */}
                <section className="grid grid-cols-2 gap-4">
                    <button
                        onClick={() => {
                            const csvContent = "data:text/csv;charset=utf-8,"
                                + ["ID,DhikrID,Count,Timestamp"].join(",") + "\n"
                                + history.map(h => `${h.id},${h.dhikrId},${h.count},${new Date(h.timestamp).toISOString()}`).join("\n");
                            const encodedUri = encodeURI(csvContent);
                            const link = document.createElement("a");
                            link.setAttribute("href", encodedUri);
                            link.setAttribute("download", `tasbeeh_data_${new Date().toISOString().split('T')[0]}.csv`);
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
                    >
                        <Download className="w-4 h-4 text-[#fde047]" />
                        <span className="text-xs font-bold uppercase tracking-wider">Export CSV</span>
                    </button>
                    <button
                        onClick={() => {
                            const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
                            const link = document.createElement("a");
                            link.setAttribute("href", dataStr);
                            link.setAttribute("download", `tasbeeh_data_${new Date().toISOString().split('T')[0]}.json`);
                            document.body.appendChild(link);
                            link.click();
                            document.body.removeChild(link);
                        }}
                        className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
                    >
                        <Download className="w-4 h-4 text-[#84cc16]" />
                        <span className="text-xs font-bold uppercase tracking-wider">Export JSON</span>
                    </button>
                </section>
            </div>
        </motion.div>
    );
};
