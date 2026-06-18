import { createBrowserRouter, Navigate } from "react-router";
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
                Component: () => <Navigate to="/home" replace />
            },
            {
                path: 'home',
                children: [
                    { index: true, Component: Home },
                    { path: 'about', Component: Home },
                    { path: 'skills', Component: Home },
                    { path: 'education', Component: Home },
                    { path: 'project', Component: Home },
                    { path: 'project/:id', Component: ProjectDetails },
                    { path: 'contact', Component: Home },
                ]
            }
        ]
    }
])
