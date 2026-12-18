import * as Pages from "@/pages"

export const routes = [
  {
    title: "Stock Summary",
    route: "/",
    page: <Pages.StockSummary />,
  },
  {
    title: "Login",
    route: "/login",
    page: <Pages.Login />,
  },
  {
    title: "Sign up",
    route: "/sing-up",
    page: <Pages.SingUp />,
  },
  {
    title: "Error",
    route: "*",
    page: <Pages.Error />,
  },
  {
    title: "Stock Summary",
    route: "/stock-summary",
    page: <Pages.StockSummary />,
  },
  {
    title: "Stock Requests",
    route: "/stock-requests",
    page: <Pages.StockRequests />,
  },
  {
    title: "Return Approvals",
    route: "/return-approvals",
    page: <Pages.ReturnApprovals />,
  },
  {
    title: "Distribution Runs",
    route: "/distribution-runs",
    page: <Pages.DistributionRuns />,
  },
  {
    title: "Stock Requests",
    route: "/fdo",
    page: <Pages.FDOStockRequests />,
  },
  {
    title: "Stock Requests",
    route: "/fdo/stock-requests",
    page: <Pages.FDOStockRequests />,
  },
  {
    title: "Run History",
    route: "/fdo/run-history",
    page: <Pages.FDORunHistory />,
  },
  {
    title: "Distributions",
    route: "/fdo/distributions",
    page: <Pages.FDODistributions />,
  },
];
