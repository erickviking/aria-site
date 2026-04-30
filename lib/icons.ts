import {
  MoonStar,
  MessageSquare,
  TrendingDown,
  Stethoscope,
  MessageCircle,
  Shield,
  GitBranch,
  Clock,
  Calendar,
  PauseCircle,
  Lock,
  Pause,
  FileText,
  ShieldCheck,
  Flag,
  Check,
  X,
  type LucideIcon,
} from "lucide-react"

const iconMap: Record<string, LucideIcon> = {
  MoonStar,
  MessageSquare,
  TrendingDown,
  Stethoscope,
  MessageCircle,
  Shield,
  GitBranch,
  Clock,
  Calendar,
  PauseCircle,
  Lock,
  Pause,
  FileText,
  ShieldCheck,
  Flag,
  Check,
  X,
}

export function getIcon(name: string): LucideIcon {
  const Icon = iconMap[name]
  if (!Icon) {
    return MessageSquare
  }
  return Icon
}