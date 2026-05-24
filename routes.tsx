import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./components/Home";
import { Journal } from "./components/Journal";
import { Emotion } from "./components/Emotion";
import { Community } from "./components/Community";
import { AISupport } from "./components/AISupport";
import { Emergency } from "./components/Emergency";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "journal", Component: Journal },
      { path: "emotion", Component: Emotion },
      { path: "community", Component: Community },
      { path: "ai-support", Component: AISupport },
      { path: "emergency", Component: Emergency },
    ],
  },
]);
