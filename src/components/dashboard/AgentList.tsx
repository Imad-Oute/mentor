import { motion } from "framer-motion";
import { Brain, Briefcase, TrendingUp, Zap } from "lucide-react";

type Agent = "ai-mindset" | "business-mentor" | "marketer-mentor" | "assistant";

interface AgentListProps {
  selectedAgent: Agent;
  onSelectAgent: (agent: Agent) => void;
}

const agents = [
  {
    id: "ai-mindset" as Agent,
    name: "AI Mindset Coach",
    icon: Brain,
    status: "online",
  },
  {
    id: "business-mentor" as Agent,
    name: "Business Mentor",
    icon: Briefcase,
    status: "online",
  },
  {
    id: "marketer-mentor" as Agent,
    name: "Marketing Mentor",
    icon: TrendingUp,
    status: "online",
  },
  {
    id: "assistant" as Agent,
    name: "MyAssistant",
    icon: Zap,
    status: "online",
  },
];

const AgentList = ({ selectedAgent, onSelectAgent }: AgentListProps) => {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-muted-foreground uppercase mb-3">
        Your Mentors
      </h3>
      {agents.map((agent) => {
        const Icon = agent.icon;
        const isSelected = selectedAgent === agent.id;
        
        return (
          <motion.button
            key={agent.id}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectAgent(agent.id)}
            className={`w-full p-3 rounded-lg flex items-center gap-3 transition-colors ${
              isSelected
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-foreground hover:bg-secondary/80"
            }`}
          >
            <div className="relative">
              <Icon className="w-5 h-5" />
              {agent.status === "online" && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent rounded-full" />
              )}
            </div>
            <span className="text-sm font-medium">{agent.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
};

export default AgentList;
