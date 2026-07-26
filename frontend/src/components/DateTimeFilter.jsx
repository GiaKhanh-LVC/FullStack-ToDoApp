import React from "react";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

import { options } from "@/lib/data";

const DateTimeFilter = ({ dateQuery, setDateQuery }) => {
    // FIX: tự tìm label tiếng Việt tương ứng với value đang chọn,
    // không để SelectValue tự suy ra (nó có thể fallback về raw value = "today")
    const currentLabel =
        options.find((option) => option.value === dateQuery)?.label ?? "Hôm nay";

    return (
        <Select value={dateQuery} onValueChange={setDateQuery}>
            <SelectTrigger className="w-fit rounded-full border-none bg-blue-50 text-blue-600 font-medium px-4">
                <SelectValue placeholder="Hôm nay">
                    {currentLabel}
                </SelectValue>
            </SelectTrigger>
            <SelectContent align="start" className="rounded-2xl p-2">
                {options.map((option) => (
                    <SelectItem
                        key={option.value}
                        value={option.value}
                        className="rounded-lg py-2.5 data-[state=checked]:bg-blue-50 data-[state=checked]:text-blue-600"
                    >
                        {option.label}
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default DateTimeFilter;