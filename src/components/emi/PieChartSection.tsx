"use client";

import React, { memo, useMemo } from "react";
import { PieChart as PieChartIcon } from "lucide-react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

interface Props {
  pieData: { name: string; value: number; color: string }[];
  formatCurrency: (amount: number) => string;
}

function PieChartSectionComponent({ pieData, formatCurrency }: Props) {

  const cells = useMemo(
    () =>
      pieData.map((entry, index) => (
        <Cell key={index} fill={entry.color} />
      )),
    [pieData]
  );

  return (
    <Card className="transition-transform duration-200 hover:scale-[1.01] hover:shadow-md">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <PieChartIcon className="w-5 h-5 text-blue-600" />
          <span>Principal vs Interest</span>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                isAnimationActive={false}
              >
                {cells}
              </Pie>
              <Tooltip
                formatter={(value, name) => [
                  formatCurrency(value as number),
                  name,
                ]}
                contentStyle={{
                  borderRadius: "8px",
                  borderColor: "#E5E7EB",
                  backgroundColor: "white",
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
          {pieData.map((item, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="font-medium">{item.name}</span>
              <span className="text-gray-500 ml-auto">
                {formatCurrency(item.value)}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export default memo(PieChartSectionComponent);
