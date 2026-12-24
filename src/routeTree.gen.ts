/* eslint-disable */
// @ts-nocheck

import { Route as rootRouteImport } from "./routes/__root";
import { Route as IndexRouteImport } from "./routes/index";
import { Route as AuthenticatedRouteRouteImport } from "./routes/_authenticated/route";
import { Route as AccountRouteImport } from "./routes/account";
import { Route as AuthRouteImport } from "./routes/auth";
import { Route as CustomTourRouteImport } from "./routes/custom-tour";
import { Route as DeleteAccountRouteImport } from "./routes/delete-account";
import { Route as DemoVideosRouteImport } from "./routes/demo-videos";
import { Route as RoadTripsRouteImport } from "./routes/road-trips";
import { Route as RoadTripsTripIdRouteImport } from "./routes/road-trips.$tripId";
import { Route as SeasonalTourTourIdRouteImport } from "./routes/seasonal-tour.$tourId";
import { Route as SeasonalToursRouteImport } from "./routes/seasonal-tours";
import { Route as SubscriptionRouteImport } from "./routes/subscription";
import { Route as AuthenticatedAdminRouteImport } from "./routes/_authenticated/admin";

const IndexRoute = IndexRouteImport.update({
  id: "/",
  path: "/",
  getParentRoute: () => rootRouteImport,
} as any);

const AuthenticatedRouteRoute = AuthenticatedRouteRouteImport.update({
  id: "/_authenticated",
  getParentRoute: () => rootRouteImport,
} as any);

const AccountRoute = AccountRouteImport.update({
  id: "/account",
  path: "/account",
  getParentRoute: () => rootRouteImport,
} as any);

const AuthRoute = AuthRouteImport.update({
  id: "/auth",
  path: "/auth",
  getParentRoute: () => rootRouteImport,
} as any);

const CustomTourRoute = CustomTourRouteImport.update({
  id: "/custom-tour",
  path: "/custom-tour",
  getParentRoute: () => rootRouteImport,
} as any);

const DeleteAccountRoute = DeleteAccountRouteImport.update({
  id: "/delete-account",
  path: "/delete-account",
  getParentRoute: () => rootRouteImport,
} as any);

const DemoVideosRoute = DemoVideosRouteImport.update({
  id: "/demo-videos",
  path: "/demo-videos",
  getParentRoute: () => rootRouteImport,
} as any);

const RoadTripsRoute = RoadTripsRouteImport.update({
  id: "/road-trips",
  path: "/road-trips",
  getParentRoute: () => rootRouteImport,
} as any);

const RoadTripsTripIdRoute = RoadTripsTripIdRouteImport.update({
  id: "/$tripId",
  path: "/$tripId",
  getParentRoute: () => RoadTripsRoute,
} as any);

const SeasonalTourTourIdRoute = SeasonalTourTourIdRouteImport.update({
  id: "/seasonal-tour/$tourId",
  path: "/seasonal-tour/$tourId",
  getParentRoute: () => rootRouteImport,
} as any);

const SeasonalToursRoute = SeasonalToursRouteImport.update({
  id: "/seasonal-tours",
  path: "/seasonal-tours",
  getParentRoute: () => rootRouteImport,
} as any);

const SubscriptionRoute = SubscriptionRouteImport.update({
  id: "/subscription",
  path: "/subscription",
  getParentRoute: () => rootRouteImport,
} as any);

const AuthenticatedAdminRoute = AuthenticatedAdminRouteImport.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => AuthenticatedRouteRoute,
} as any);

export interface FileRoutesByFullPath {
  "/": typeof IndexRoute;
  "/account": typeof AccountRoute;
  "/auth": typeof AuthRoute;
  "/custom-tour": typeof CustomTourRoute;
  "/delete-account": typeof DeleteAccountRoute;
  "/demo-videos": typeof DemoVideosRoute;
  "/road-trips": typeof RoadTripsRouteWithChildren;
  "/road-trips/$tripId": typeof RoadTripsTripIdRoute;
  "/seasonal-tour/$tourId": typeof SeasonalTourTourIdRoute;
  "/seasonal-tours": typeof SeasonalToursRoute;
  "/subscription": typeof SubscriptionRoute;
  "/admin": typeof AuthenticatedAdminRoute;
}

export interface FileRoutesByTo {
  "/": typeof IndexRoute;
  "/account": typeof AccountRoute;
  "/auth": typeof AuthRoute;
  "/custom-tour": typeof CustomTourRoute;
  "/delete-account": typeof DeleteAccountRoute;
  "/demo-videos": typeof DemoVideosRoute;
  "/road-trips": typeof RoadTripsRouteWithChildren;
  "/road-trips/$tripId": typeof RoadTripsTripIdRoute;
  "/seasonal-tour/$tourId": typeof SeasonalTourTourIdRoute;
  "/seasonal-tours": typeof SeasonalToursRoute;
  "/subscription": typeof SubscriptionRoute;
  "/admin": typeof AuthenticatedAdminRoute;
}

export interface FileRoutesById {
  __root__: typeof rootRouteImport;
  "/": typeof IndexRoute;
  "/_authenticated": typeof AuthenticatedRouteRouteWithChildren;
  "/account": typeof AccountRoute;
  "/auth": typeof AuthRoute;
  "/custom-tour": typeof CustomTourRoute;
  "/delete-account": typeof DeleteAccountRoute;
  "/demo-videos": typeof DemoVideosRoute;
  "/road-trips": typeof RoadTripsRouteWithChildren;
  "/road-trips/$tripId": typeof RoadTripsTripIdRoute;
  "/seasonal-tour/$tourId": typeof SeasonalTourTourIdRoute;
  "/seasonal-tours": typeof SeasonalToursRoute;
  "/subscription": typeof SubscriptionRoute;
  "/_authenticated/admin": typeof AuthenticatedAdminRoute;
}

export interface FileRouteTypes {
  fileRoutesByFullPath: FileRoutesByFullPath;
  fullPaths:
    | "/"
    | "/account"
    | "/auth"
    | "/custom-tour"
    | "/delete-account"
    | "/demo-videos"
    | "/road-trips"
    | "/road-trips/$tripId"
    | "/seasonal-tour/$tourId"
    | "/seasonal-tours"
    | "/subscription"
    | "/admin";
  fileRoutesByTo: FileRoutesByTo;
  to:
    | "/"
    | "/account"
    | "/auth"
    | "/custom-tour"
    | "/delete-account"
    | "/demo-videos"
    | "/road-trips"
    | "/road-trips/$tripId"
    | "/seasonal-tour/$tourId"
    | "/seasonal-tours"
    | "/subscription"
    | "/admin";
  id:
    | "__root__"
    | "/"
    | "/_authenticated"
    | "/account"
    | "/auth"
    | "/custom-tour"
    | "/delete-account"
    | "/demo-videos"
    | "/road-trips"
    | "/road-trips/$tripId"
    | "/seasonal-tour/$tourId"
    | "/seasonal-tours"
    | "/subscription"
    | "/_authenticated/admin";
  fileRoutesById: FileRoutesById;
}

export interface RootRouteChildren {
  IndexRoute: typeof IndexRoute;
  AuthenticatedRouteRoute: typeof AuthenticatedRouteRouteWithChildren;
  AccountRoute: typeof AccountRoute;
  AuthRoute: typeof AuthRoute;
  CustomTourRoute: typeof CustomTourRoute;
  DeleteAccountRoute: typeof DeleteAccountRoute;
  DemoVideosRoute: typeof DemoVideosRoute;
  RoadTripsRoute: typeof RoadTripsRouteWithChildren;
  SeasonalTourTourIdRoute: typeof SeasonalTourTourIdRoute;
  SeasonalToursRoute: typeof SeasonalToursRoute;
  SubscriptionRoute: typeof SubscriptionRoute;
}

interface AuthenticatedRouteRouteChildren {
  AuthenticatedAdminRoute: typeof AuthenticatedAdminRoute;
}

const AuthenticatedRouteRouteChildren: AuthenticatedRouteRouteChildren = {
  AuthenticatedAdminRoute: AuthenticatedAdminRoute,
};

const AuthenticatedRouteRouteWithChildren =
  AuthenticatedRouteRoute._addFileChildren(AuthenticatedRouteRouteChildren);

interface RoadTripsRouteChildren {
  RoadTripsTripIdRoute: typeof RoadTripsTripIdRoute;
}

const RoadTripsRouteChildren: RoadTripsRouteChildren = {
  RoadTripsTripIdRoute: RoadTripsTripIdRoute,
};

const RoadTripsRouteWithChildren = RoadTripsRoute._addFileChildren(RoadTripsRouteChildren);

const rootRouteChildren: RootRouteChildren = {
  IndexRoute,
  AuthenticatedRouteRoute: AuthenticatedRouteRouteWithChildren,
  AccountRoute,
  AuthRoute,
  CustomTourRoute,
  DeleteAccountRoute,
  DemoVideosRoute,
  RoadTripsRoute: RoadTripsRouteWithChildren,
  SeasonalTourTourIdRoute,
  SeasonalToursRoute,
  SubscriptionRoute,
};

export const routeTree = rootRouteImport
  ._addFileChildren(rootRouteChildren)
  ._addFileTypes<FileRouteTypes>();
