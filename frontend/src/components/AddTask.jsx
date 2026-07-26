import { Card } from "./ui/card.jsx";
import { Input } from "./ui/input.jsx";
import { Button } from "@base-ui/react";
import { Plus } from "lucide-react";
import React, { useEffect, useState } from "react";

import { toast } from "sonner"
import api from "@/lib/axios.js";

const AddTask = ({ handleNewTaskAdded }) => {
    const [newTaskTitle, setNewTaskTitle] = useState("");
    const addTask = async () => {
        if (newTaskTitle.trim()) {
            try {
                await api.post("/tasks", { title: newTaskTitle });
                toast.success(`Nhiệm vụ ${newTaskTitle} đã được thêm vào.`);
                handleNewTaskAdded();
            } catch (error) {
                console.error("Lỗi xảy ra khi thêm task.", error);
                toast.error("Lỗi xảy ra khi thêm nhiệm vụ mới.");
            }

            setNewTaskTitle("");

        } else {
            toast.error("Bạn cần nhập nội dung của nhiệm vụ.")
        }
    };

    const handleKeyPress = (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    };

    return (
        <Card className="p-6 border-0 bg-gradient-card shadow-custom-lg">
            <div className="flex flex-col gap-3 sm:flex-row">
                <Input
                    type="text"
                    placeholder="Cần phải làm gì?"
                    className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-1 focus:ring-primary/30"
                    value={newTaskTitle}
                    onChange={(even) => setNewTaskTitle(even.target.value)}
                    onKeyPress={handleKeyPress}
                />

                <Button
                    variant="gradient"
                    size="xl"
                    className="px-6 flex flex-row items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-xl shadow-md hover:opacity-90 hover:shadow-lg active:scale-95 active:shadow-sm transition-all duration-150 border-0"
                    onClick={addTask}
                    disabled={!newTaskTitle.trim()}
                >
                    <Plus className="size-5" />
                    <span>Add</span>
                </Button>
            </div>

        </Card>
    );
};
export default AddTask;