import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

interface ActionCardProps {
  title: string;
  description: string;
  onExecute: () => void;
}

const ActionCard = ({ title, description, onExecute }: ActionCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-4 rounded-lg bg-card border border-border hover:border-primary/50 transition-colors cursor-pointer group"
      onClick={onExecute}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <h4 className="text-sm font-semibold mb-1">{title}</h4>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
        
        <Button
          size="icon"
          variant="ghost"
          className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </motion.div>
  );
};

export default ActionCard;
