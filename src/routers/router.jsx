import { createBrowserRouter } from "react-router";
import RootLayouts from "../layouts/RootLayouts";
import Home from "../pages/home/Home";
import ProjectDetails from "../pages/projects/ProjectDetails";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: RootLayouts,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path:'/projects/:id',
                Component: ProjectDetails
            }
        ]
    }
])