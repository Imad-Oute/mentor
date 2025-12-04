import { motion } from "framer-motion";
import { Clock, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface Task {
  id: string;
  title: string;
  type: string;
  status: "queued" | "running" | "completed" | "failed";
  created_at: string;
}

interface TaskListProps {
  tasks: Task[];
}

const statusConfig = {
  queued: { icon: Clock, color: "text-muted-foreground", bg: "bg-secondary" },
  running: { icon: Loader2, color: "text-accent", bg: "bg-accent/10" },
  completed: { icon: CheckCircle2, color: "text-accent", bg: "bg-accent/10" },
  failed: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10" },
};

const TaskList = ({ tasks }: TaskListProps) => {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-sm text-muted-foreground">No tasks yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Create tasks from mentor suggestions
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task, index) => {
        const config = statusConfig[task.status];
        const Icon = config.icon;

        return (
          <motion.div
            key={task.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-3 rounded-lg bg-card border border-border"
          >
            <div className="flex items-start gap-3">
              <div className={`p-2 rounded-lg ${config.bg}`}>
                <Icon
                  className={`w-4 h-4 ${config.color} ${
                    task.status === "running" ? "animate-spin" : ""
                  }`}
                />
              </div>
              
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{task.title}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {task.status}
                </p>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default TaskList;
