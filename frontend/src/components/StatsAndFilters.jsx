import React from "react";
import { Button } from "@/components/ui/button.jsx";
import { Badge } from "@/components/ui/badge.jsx";
import { ListTodo, CheckCircle2, ListFilter } from "lucide-react";
import { FilterType } from "@/lib/data.js";

const StatsAndFilters = ({ completedTasksCount = 0, activeTasksCount = 0, filter = "all", setFilter }) => {
    return (
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            {/* Thống kê số lượng nhiệm vụ hoàn thành và đang làm */}
            <div className="flex gap-3">
                <Badge
                    variant="secondary"
                    className="gap-1.5 px-3 py-1.5 bg-white/60 backdrop-blur-sm text-info border border-info/20 rounded-full font-medium shadow-sm"
                >
                    <ListTodo className="size-3.5" />
                    {activeTasksCount} {FilterType.active}
                </Badge>
                <Badge
                    variant="secondary"
                    className="gap-1.5 px-3 py-1.5 bg-white/60 backdrop-blur-sm text-success border border-success/20 rounded-full font-medium shadow-sm"
                >
                    <CheckCircle2 className="size-3.5" />
                    {completedTasksCount} {FilterType.completed}
                </Badge>
            </div>

            {/* Bộ lọc nhiệm vụ */}
            <div className="flex flex-wrap gap-2 p-1 bg-white/40 rounded-full sm:flex-row">
                {Object.keys(FilterType).map((type) => (
                    <Button
                        key={type}
                        variant={filter === type ? "gradient" : "ghost"}
                        size="sm"
                        className={`capitalize rounded-full transition-all duration-200 ${filter === type
                            ? "shadow-md"
                            : "text-muted-foreground hover:bg-white/70 hover:text-foreground"
                            }`}
                        onClick={() => setFilter(type)}
                    >
                        <ListFilter className="size-4" />
                        {FilterType[type]}
                    </Button>
                ))}
            </div>
        </div>
    );
};

export default StatsAndFilters;