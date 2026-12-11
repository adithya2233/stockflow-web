import {
  Login,
  Error,
  StockSummary,
  StockRequests,
  ReturnApprovals,
  DistributionRuns,
} from "@/pages";

import * as Pages from "@/pages"
// import { FDODistributions, FDOStockRequests, FODRunHistory } from "@/pages/fdo";

export const routes = [
  {
    route: "/",
    page: <StockSummary />,
  },
  {
    route: "/login",
    page: <Login />,
  },
  {
    route: "*",
    page: <Error />,
  },
  {
    route: "/stock-summary",
    page: <StockSummary />,
  },
  {
    route: "/stock-requests",
    page: <StockRequests />,
  },
  {
    route: "/return-approvals",
    page: <ReturnApprovals />,
  },
  {
    route: "/distribution-runs",
    page: <DistributionRuns />,
  },
  {
    route:"/fdo",
    page:<Pages.FDOStockRequests/>
  },
  {
    route:"/fdo/stock-requests",
    page:<Pages.FDOStockRequests/>
  },
  {
    route:"/fdo/distributions",
    page:<Pages.FDODistributions/>
  },
  {
    route:"/fdo/run-history",
    page:<Pages.FODRunHistory/>
  },
];
