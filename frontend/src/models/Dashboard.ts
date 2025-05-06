import { Widget } from "./Widget";

export type Dashboard = {
    name: string;
    id: string;
    project_id: string;
    
    widgets: Widget[][];
};
