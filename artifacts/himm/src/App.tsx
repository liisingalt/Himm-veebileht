import { Router, Route, Switch } from "wouter";
import HimmSite from "@/pages/HimmSite";
import Paringud from "@/pages/Paringud";

function App() {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <Router base={base}>
      <Switch>
        <Route path="/paringud" component={Paringud} />
        <Route component={HimmSite} />
      </Switch>
    </Router>
  );
}

export default App;
