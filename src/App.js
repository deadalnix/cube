// @flow
import type { Node } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import Layout from "layout/Layout";

import ThemeContextWrapper from "./components/ThemeWrapper/ThemeWrapper";
import BackgroundColorWrapper from "./components/BackgroundColorWrapper/BackgroundColorWrapper";

const App = (): Node => (
    <ThemeContextWrapper>
        <BackgroundColorWrapper>
            <Router basename={process.env.PUBLIC_URL}>
                <Layout />
            </Router>
        </BackgroundColorWrapper>
    </ThemeContextWrapper>
);

export default App;
