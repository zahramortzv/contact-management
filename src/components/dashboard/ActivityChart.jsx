import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";
import { useTranslation } from "react-i18next";
import { monthlyActivity } from "../../data/mockData";

function CustomTooltip({ active, payload, label }) {
    const { t } = useTranslation();

    if (active && payload && payload.length) {
        return (
            <div className="rounded-2xl border border-[#EEEAF6] bg-white px-4 py-3 shadow-xl shadow-[#29243C]/10">
                <p className="text-xs font-semibold text-[#9993A8]">{label}</p>

                <p className="mt-1 text-lg font-extrabold text-[#A95778]">
                    {payload[0].value}
                    <span className="ml-1 text-xs font-medium text-[#77718A]">
                        {t("dashboard.newContacts")}
                    </span>
                </p>
            </div>
        );
    }

    return null;
}

function ActivityChart() {
    const { t } = useTranslation();
    return (
        <section className="rounded-3xl border border-[#EEEAF6] bg-white p-5 shadow-sm shadow-[#29243C]/[0.03] sm:p-6">
            <div className="mb-6">
                <h2 className="text-lg font-extrabold text-[#29243C]">
                    {t("dashboard.contactActivity")}
                </h2>

                <p className="mt-1 text-sm text-[#9993A8]">
                    {t("dashboard.activityDescription")}
                </p>
            </div>

            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                        data={monthlyActivity}
                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                    >
                        <defs>
                            <linearGradient
                                id="activityGradient"
                                x1="0"
                                y1="0"
                                x2="0"
                                y2="1"
                            >
                                <stop
                                    offset="0%"
                                    stopColor="#A95778"
                                    stopOpacity={0.3}
                                />
                                <stop
                                    offset="100%"
                                    stopColor="#A95778"
                                    stopOpacity={0}
                                />
                            </linearGradient>
                        </defs>

                        <CartesianGrid
                            stroke="#F1EEF7"
                            strokeDasharray="4 4"
                            vertical={false}
                        />

                        <XAxis
                            dataKey="month"
                            tickFormatter={(month) =>
                                t(`dashboard.months.${month}`)
                            }
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#9993A8", fontSize: 12 }}
                            dy={10}
                        />

                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#9993A8", fontSize: 12 }}
                            allowDecimals={false}
                        />

                        <Tooltip
                            content={<CustomTooltip />}
                            cursor={{
                                stroke: "#D9CBFF",
                                strokeDasharray: "4 4",
                            }}
                        />

                        <Area
                            dot={{
                                r: 4,
                                fill: "#A95778",
                                strokeWidth: 2,
                                stroke: "#FFFFFF",
                            }}
                            activeDot={{
                                r: 7,
                                fill: "#A95778",
                                stroke: "#FFFFFF",
                                strokeWidth: 3,
                            }}
                            type="monotone"
                            dataKey="contacts"
                            stroke="#A95778"
                            strokeWidth={3}
                            fill="url(#activityGradient)"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </section>
    );
}

export default ActivityChart;
