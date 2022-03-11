// @flow
import { type Node } from "react";

/*!

=========================================================
* Black Dashboard React v1.2.0
=========================================================

* Product Page: https://www.creative-tim.com/product/black-dashboard-react
* Copyright 2020 Creative Tim (https://www.creative-tim.com)
* Licensed under MIT (https://github.com/creativetimofficial/black-dashboard-react/blob/master/LICENSE.md)

* Coded by Creative Tim

=========================================================

* The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

*/
import Dashboard from "views/Dashboard.js";
import Icons from "views/Icons.js";
import Notifications from "views/Notifications.js";
import TableList from "views/TableList.js";
import Typography from "views/Typography.js";
import UserProfile from "views/UserProfile.js";

import HelloCube from "HelloCube";

export type Route = {|
    path: string,
    name: string,
    icon: string,
    Component: () => Node,
|};

const routes: Array<Route> = [
    {
        path: "dashboard",
        name: "Dashboard",
        icon: "tim-icons icon-chart-pie-36",
        Component: Dashboard,
    },
    {
        path: "cube",
        name: "Cube",
        icon: "tim-icons icon-app",
        Component: HelloCube,
    },
    {
        path: "icons",
        name: "Icons",
        icon: "tim-icons icon-atom",
        Component: Icons,
    },
    {
        path: "notifications",
        name: "Notifications",
        icon: "tim-icons icon-bell-55",
        Component: Notifications,
    },
    {
        path: "user-profile",
        name: "User Profile",
        icon: "tim-icons icon-single-02",
        Component: UserProfile,
    },
    {
        path: "tables",
        name: "Table List",
        icon: "tim-icons icon-puzzle-10",
        Component: TableList,
    },
    {
        path: "typography",
        name: "Typography",
        icon: "tim-icons icon-align-center",
        Component: Typography,
    },
];

export default routes;
