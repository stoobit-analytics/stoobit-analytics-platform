export type Widget = {
    title: string;
    description: string;

    project_id: string | undefined;

    type: string;
    unique_users: boolean;

    breakdown: string;
    group: Tag | undefined;
    filters: Tag[];

    start_time: string;
    end_time: string;
};

export type Tag = {
    key: string;
    values: string[];
};