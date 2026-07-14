import Layout from "./components/Layout";
import Home from "./pages/Home";
import { Toaster } from "sonner";

function App() {
  return (
    <Layout>
      <Home />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#0B1120",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
          },
        }}
      />
    </Layout>
  );
}

export default App;