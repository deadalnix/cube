// @flow
import type { Node } from "react";
import { BrowserRouter as Router } from "react-router-dom";

import Layout from "layout/Layout";

const App = (): Node => (
    <Router basename={process.env.PUBLIC_URL}>
        <Layout />
    </Router>
);

export default App;
