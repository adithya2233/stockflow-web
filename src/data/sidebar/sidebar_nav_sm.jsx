import {
  BarChart3,
  ClipboardList,
  PackageCheck,
  RotateCcw,
  Subtitles,
} from "lucide-react";

export const sidebarNavSM = [
  {
    label: "Stock Summary",
    icon: BarChart3,
    to: "/stock-summary",
    activepaths: ["/", "/stock-summary"],
  },
  {
    label: "Stock Requests",
    icon: ClipboardList,
    badge: 3,
    to: "/stock-requests",
  },
  { label: "Distribution Runs", icon: PackageCheck, to: "/distribution-runs" },
  {
    label: "Return Approvals",
    icon: RotateCcw,
    badge: 2,
    to: "/return-approvals",
  },
];

export const sidebarProfileSM = {
  name: "Adithya Nethmini",
  role: "Stock Manager",
  detail: "Colombo Central Warehouse",
};

export const sidebarHeaderSM = {
  title: "StockFlow",
  subtitle: "Distribution System",
};