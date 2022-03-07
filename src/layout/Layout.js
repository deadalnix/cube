// @flow
import { type Node, useState } from "react";
import { Route, Routes, Navigate, useLocation } from "react-router-dom";

import cx from "classnames";
import styles from "layout/Layout.scss";

import Sidebar from "layout/Sidebar";
import Footer from "layout/Footer";
import FixedPlugin from "layout/FixedPlugin";

// core components
import AdminNavbar from "components/Navbars/AdminNavbar.js";

import routes from "routes.js";

import logo from "assets/img/react-logo.png";
import { BackgroundColorContext } from "contexts/BackgroundColorContext";

const Admin = (): Node => {
    const location = useLocation();
    const [sidebarOpened, setsidebarOpened] = useState(false);

    // this function opens and closes the sidebar on small devices
    const toggleSidebar = () => {
        setsidebarOpened(!sidebarOpened);
    };

    const getRoutes = routes =>
        routes.map((prop, key) => (
            <Route path={prop.path} element={<prop.component />} key={key} />
        ));

    const title = (() => {
        for (const r of routes) {
            if (location.pathname === "/" + r.path) {
                return r.name;
            }
        }

        return "Twisty Space";
    })();

    return (
        <BackgroundColorContext.Consumer>
            {({ color, changeColor }) => (
                <>
                    <div
                        className={cx(styles.wrapper, {
                            [styles.navopen]: sidebarOpened,
                        })}
                    >
                        <Sidebar
                            routes={routes}
                            logo={{
                                link: "https://deadalnix.github.io/cube/",
                                text: "Twisty Space",
                                imgSrc: logo,
                            }}
                            opened={sidebarOpened}
                            close={() => setsidebarOpened(false)}
                        />
                        <div className={styles.panel} data={color}>
                            <AdminNavbar
                                brandText={title}
                                toggleSidebar={toggleSidebar}
                                sidebarOpened={sidebarOpened}
                            />
                            <div className={styles.content}>
                                <Routes>
                                    {getRoutes(routes)}
                                    <Route
                                        path="*"
                                        element={<Navigate to="/cube" />}
                                    />
                                </Routes>
                            </div>
                            <Footer />
                        </div>
                    </div>
                    <FixedPlugin
                        bgColor={color}
                        handleBgClick={changeColor}
                        sidebarOpened={sidebarOpened}
                    />
                </>
            )}
        </BackgroundColorContext.Consumer>
    );
};

export default Admin;
