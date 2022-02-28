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
import React from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";

// core components
import AdminNavbar from "components/Navbars/AdminNavbar.js";
import Footer from "components/Footer/Footer.js";
import Sidebar from "components/Sidebar/Sidebar.js";
import FixedPlugin from "components/FixedPlugin/FixedPlugin.js";

import routes from "routes.js";

import logo from "assets/img/react-logo.png";
import { BackgroundColorContext } from "contexts/BackgroundColorContext";

import HelloCube from "HelloCube";

const Admin = props => {
    const location = useLocation();
    const mainPanelRef = React.useRef(null);
    const [sidebarOpened, setsidebarOpened] = React.useState(
        document.documentElement.className.indexOf("nav-open") !== -1
    );
    // this function opens and closes the sidebar on small devices
    const toggleSidebar = () => {
        document.documentElement.classList.toggle("nav-open");
        setsidebarOpened(!sidebarOpened);
    };
    const getRoutes = routes => {
        return routes.map((prop, key) => {
            return (
                <Route
                    path={prop.path}
                    element={<prop.component />}
                    key={key}
                />
            );
        });
    };
    const getBrandText = path => {
        for (let i = 0; i < routes.length; i++) {
            if (
                location.pathname.indexOf(routes[i].layout + routes[i].path) !==
                -1
            ) {
                return routes[i].name;
            }
        }
        return "Brand";
    };
    return (
        <BackgroundColorContext.Consumer>
            {({ color, changeColor }) => (
                <>
                    <div className="wrapper">
                        <Sidebar
                            routes={routes}
                            logo={{
                                outterLink: "https://deadalnix.github.io/cube/",
                                text: "Twisty Space",
                                imgSrc: logo,
                            }}
                            toggleSidebar={toggleSidebar}
                        />
                        <div
                            className="main-panel"
                            ref={mainPanelRef}
                            data={color}
                        >
                            <AdminNavbar
                                brandText={getBrandText(location.pathname)}
                                toggleSidebar={toggleSidebar}
                                sidebarOpened={sidebarOpened}
                            />
                            <Routes>
                                {getRoutes(routes)}
                                <Route path="cube" element={<HelloCube />} />
                                <Route
                                    path="*"
                                    element={<Navigate to="/admin/dashboard" />}
                                />
                            </Routes>
                            {
                                // we don't want the Footer to be rendered on map page
                                location.pathname === "/admin/maps" ? null : (
                                    <Footer fluid />
                                )
                            }
                        </div>
                    </div>
                    <FixedPlugin bgColor={color} handleBgClick={changeColor} />
                </>
            )}
        </BackgroundColorContext.Consumer>
    );
};

export default Admin;
