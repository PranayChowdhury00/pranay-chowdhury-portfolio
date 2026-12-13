import {
  Bot,
  Briefcase,
  BookOpen,
  Building2,
  Calculator,
  ClipboardList,
  Clock,
  Code2,
  Cpu,
  FileText,
  Globe,
  LayoutTemplate,
  Layers,
  ListChecks,
  Palette,
  RefreshCw,
  Search,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Table2,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react'

// Maps the string keys used in /src/data to icon components.
const MAP = {
  bot: Bot,
  briefcase: Briefcase,
  book: BookOpen,
  building: Building2,
  calculator: Calculator,
  cart: ShoppingCart,
  clipboard: ClipboardList,
  clock: Clock,
  code: Code2,
  cpu: Cpu,
  file: FileText,
  globe: Globe,
  layout: LayoutTemplate,
  layers: Layers,
  list: ListChecks,
  palette: Palette,
  refresh: RefreshCw,
  search: Search,
  shield: ShieldCheck,
  sparkles: Sparkles,
  table: Table2,
  users: Users,
  workflow: Workflow,
  wrench: Wrench,
}

export function Icon({ name, ...props }) {
  const Cmp = MAP[name] || Sparkles
  return <Cmp aria-hidden="true" {...props} />
}
