// @flow
import type { Node } from "react";
import {
    BrowserRouter as Router,
    Routes,
    Route,
    Navigate,
} from "react-router-dom";

import AdminLayout from "layouts/Admin/Admin.js";

import ThemeContextWrapper from "./components/ThemeWrapper/ThemeWrapper";
import BackgroundColorWrapper from "./components/BackgroundColorWrapper/BackgroundColorWrapper";

const App = (): Node => (
    <ThemeContextWrapper>
        <BackgroundColorWrapper>
            <Router basename={process.env.PUBLIC_URL}>
                <Routes>
                    <Route path="admin/*" element={<AdminLayout />} />
                    <Route
                        path="*"
                        element={<Navigate to="/admin/dashboard" />}
                    />
                </Routes>
            </Router>
        </BackgroundColorWrapper>
    </ThemeContextWrapper>
);

export default App;
