import React, { useState } from "react";
import { Card } from "@/components/ui/card.jsx";
import { Button } from "@base-ui/react";
import { CheckCircle2, Circle, Square } from "lucide-react";
import { cn } from "@/lib/utils.js";
import { Calendar, SquarePen, Trash2 } from "lucide-react";
import api from "@/lib/axios";
import { toast } from "sonner";
import { Input } from "./ui/input";


const TaskCard = ({ task, index, handleTaskChanged }) => {

    const [isEditting, setIsEditting] = useState(false);
    const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");

    const deleteTask = async (taskId) => {
        try {
            await api.delete(`/tasks/${taskId}`);
            toast.success('Nhiệm vụ đã xóa.');
            handleTaskChanged();
        } catch (error) {
            console.error("Lỗi xảy ra khi xóa task.", error);
            toast.error("Lỗi xảy ra khi xóa task.")

        }
    };
    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            updateTask();
        }
    };

    const toggleTaskCompleteButton = async () => {
        try {
            if (task.status === 'active') {
                await api.put(`/tasks/${task._id}`, {
                    status: "complete",
                    completedAt: new Date().toISOString(),
                });

                toast.success(`${task.title} đã hoàn thành.`)
            } else {
                await api.put(`/tasks/${task._id}`, {
                    status: 'active',
                    completedAt: null
                });
                toast.success(`${task.title} đã đổi sang chưa hoàn thành`)
            }
            handleTaskChanged();
        } catch (error) {
            console.error("Lỗi xảy ra khi chỉnh sửa task.", error);
            toast.error("Lỗi xảy ra khi chỉnh sửa task.")
        }
    }

    const updateTask = async () => {
        try {
            setIsEditting(false);
            await api.put(`/tasks/${task._id}`, {
                title: updateTaskTitle
            });
            toast.success(`Nhiệm vụ đã đổi thành ${updateTaskTitle}`)
            handleTaskChanged();
        } catch (error) {
            console.error("Lỗi xảy ra khi update task.", error);
            toast.error("Lỗi xảy ra khi update task.")
        }
    }


    return (
        <Card className={cn(
            "p-4 bg-gradient-card  border-0 shadow-custom-md hover:shadow-custom-lg transition-shadow duration-200 animate-fade-in group",
            task.status === "complete" && "opacity-75"
        )}
            style={{ animationDelay: `${index * 50}ms` }}
        >
            <div className="flex items-center gap-4">
                {/* nút tròn */}
                <Button
                    variant="ghost"
                    size="icon"
                    className={cn((
                        "flex-shrink-0 size-8 rounded-full transition-all duration-200",
                        task.status === "complete" ? 'text-success hover:text-success/80' :
                            'text-muted-foreground hover:text-primary'
                    ))}
                    onClick={toggleTaskCompleteButton}
                >
                    {task.status === "complete" ? (
                        <CheckCircle2 className="size-5" />
                    ) : (
                        <Circle className="size-5" />
                    )}



                </Button>
                {/* Hiển thị hoặc chỉnh sửa tiêu đề */}
                <div className="flex-1 min-w-0">
                    {isEditting ? (
                        <Input
                            placeholder='Cần phải làm gì?'
                            className="flex-1 h-12 text-base border-border/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                            type="text"
                            value={updateTaskTitle}
                            onChange={(e) => setUpdateTaskTitle(e.target.value)}
                            onKeyPress={handleKeyPress}
                            onBlur={() => {
                                setIsEditting(false);
                                setUpdateTaskTitle(task.title || "")
                            }}
                        />
                    ) : (
                        <p className={cn("text-base transition-all duration-200", task.status === "complete" ? "line-through text-muted-foreground"
                            : "text-foreground"
                        )}>
                            {task.title}
                        </p>
                    )}
                    {/* ngày tạo & ngày hoàn thành */}
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="size-3 text-muted-foreground" />
                        <span className="text-xs text-muted-foreground">
                            {new Date(task.createdAt).toLocaleString()}
                        </span>
                        {task.completedAt && (
                            <>
                                <span className="text-xs text-muted-foreground">
                                    -
                                </span>
                                <Calendar className="text-xs text-muted-foreground" />
                                <span className="text-xs text-muted-foreground">
                                    {new Date(task.completedAt).toLocaleString()}
                                </span>
                            </>
                        )}
                    </div>
                </div>

                {/* nút chỉnh sửa và xóa */}
                <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
                    {/* nút chỉnh sửa */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
                        onClick={() => {
                            setIsEditting(true);
                            setUpdateTaskTitle(task.title || "")

                        }}
                    >
                        <SquarePen className="size-4" />
                    </Button>
                    {/* nút xóa */}
                    <Button
                        variant="ghost"
                        size="icon"
                        className="flex-shrink-0 transition-colors size-8 text-muted-foreground hover:text-destructive"
                        onClick={() => deleteTask(task._id)}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                </div>
            </div>

        </Card>);
};
export default TaskCard;
