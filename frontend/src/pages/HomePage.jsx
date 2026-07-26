import AddTask from "@/components/AddTask.jsx";
import TaskList from "@/components/TaskList.jsx";
import StatsAndFilters from "@/components/StatsAndFilters.jsx";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";
import TaskListPagination from "@/components/TaskListPagination.jsx";
import DateTimeFilter from "@/components/DateTimeFilter.jsx";
import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import api from "@/lib/axios";
import { visibleTaskLimit } from "@/lib/data";

const Homepage = () => {
    const [taskBuffer, settaskBuffer] = useState([]);
    const [activeTaskCount, setActiveTaskCount] = useState(0);
    const [completeTaskCount, setCompleteTaskCount] = useState(0);
    const [filter, setFilter] = useState('all');
    const [dateQuery, setDateQuery] = useState('today');
    const [page, setPage] = useState(1);

    useEffect(() => {
        fetchTasks();
    }, [dateQuery])

    // logic
    const fetchTasks = async () => {
        try {
            const res = await api.get(`/tasks?filter=${dateQuery}`);
            settaskBuffer(res.data.tasks);
            setActiveTaskCount(res.data.activeCount);
            setCompleteTaskCount(res.data.completeCount);

        } catch (error) {
            console.error("Lỗi xảy ra khi truy xuất tasks:", error);
            toast.error("Lỗi xảy ra khi truy xuất tasks.", error);
        }
    };

    const handleTaskChanged = () => {
        fetchTasks();
    }
    const handleNext = () => {
        if (page < totalPages) {
            setPage((prev) => prev + 1);
        }
    };
    const handlePrev = () => {
        if (page > 1) {
            setPage((prev) => prev - 1);
        }
    };
    const handlePageChange = (newPage) => {
        setPage(newPage);
    }

    // biến 
    const filteredTasks = taskBuffer.filter((task) => {
        switch (filter) {
            case 'active':
                return task.status === "active";
            case 'completed':
                return task.status === "complete";
            default:
                return true;

        }
    });
    const visibleTasks = filteredTasks.slice(
        (page - 1) * visibleTaskLimit,
        page * visibleTaskLimit
    );
    const totalPages = Math.ceil(filteredTasks.length / visibleTaskLimit);

    return (

        <div className="h-screen w-full bg-white relative overflow-hidden">
            {/* Dual Gradient Overlay Background */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    backgroundImage: `
        linear-gradient(to right, rgba(229,231,235,0.8) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(229,231,235,0.8) 1px, transparent 1px),
        radial-gradient(circle 500px at 20% 80%, rgba(139,92,246,0.3), transparent),
        radial-gradient(circle 500px at 80% 20%, rgba(59,130,246,0.3), transparent)
      `,
                    backgroundSize: "48px 48px, 48px 48px, 100% 100%, 100% 100%",
                }}
            />
            {/* Your Content/Components */}
            <div className="container pt-8 mx-auto relative z-10 h-full">
                <div className="w-full max-w-2xl h-full p-6 mx-auto flex flex-col gap-4 overflow-hidden">

                    {/* Header */}
                    <Header />

                    {/* Tạo Nhiệm vụ */}
                    <AddTask handleNewTaskAdded={handleTaskChanged} />

                    {/* Thống kê và bộ lọc */}
                    <StatsAndFilters
                        filter={filter}
                        setFilter={setFilter}
                        activeTasksCount={activeTaskCount}
                        completedTasksCount={completeTaskCount}
                    />

                    {/* Danh sách nhiệm vụ - phần duy nhất được phép cuộn */}
                    <div className="flex-1 min-h-0 overflow-y-auto">
                        <TaskList
                            filteredTasks={visibleTasks}
                            filter={filter}
                            handleTaskChanged={handleTaskChanged}
                        />
                    </div>

                    {/* Phân trang và lọc theo Date */}
                    <div className="flex flex-col items-center justify-between gap-4 sm:flex-row shrink-0">
                        <TaskListPagination
                            handleNext={handleNext}
                            handlePrev={handlePrev}
                            handlePageChange={handlePageChange}
                            page={page}
                            totalPages={totalPages}
                        />
                        <DateTimeFilter
                            dateQuery={dateQuery}
                            setDateQuery={setDateQuery} />
                    </div>
                    {/* Footer */}
                    <Footer
                        activeTasksCount={activeTaskCount}
                        completedTasksCount={completeTaskCount}
                    />

                </div>

            </div>
        </div>


    );
};
export default Homepage;