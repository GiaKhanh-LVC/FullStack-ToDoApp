import React from "react";
import { Card } from "@/components/ui/card.jsx";
import { Circle } from "lucide-react";
const TaskEmptyState = ({ filter }) => {
    return (
        <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
            <div className="space-y-3">
                <Circle className="mx-auto size-8 text-muted-foreground" />
            </div>
            <h3 className='font-medium text-muted-foreground'>
                {
                    filter === 'active' ?
                        "Không có nhiệm vụ đang làm nào. Hãy thêm một nhiệm vụ mới để bắt đầu!" :
                        filter === 'completed' ?
                            "Chưa có nhiệm vụ nào hoàn thành. Hãy hoàn thành một nhiệm vụ để xem nó ở đây!" :
                            "Chưa có nhiệm vụ."
                }
            </h3>
            <p className="text-sm text-muted-foreground">
                {filter === 'all' ? "Hãy thêm một nhiệm vụ mới để bắt đầu!" :
                    `Chuyển sang "Tất cả" để xem tất cả nhiệm vụ ${filter === 'active' ? "đã hoàn thành" : "đang làm"} của bạn.`}

            </p>
        </Card>
    );
};
export default TaskEmptyState;
