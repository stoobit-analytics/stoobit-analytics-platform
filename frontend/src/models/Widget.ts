export type Widget = {
    title: string;
    description: string;

    type: string;
    unique_users: boolean;

    breakdown: string;
    group: Tag;
    filters: Tag[];

    start_time: string;
    end_time: string;
};

export type Tag = {
    key: string;
    values: string[];
};