export type Widget = {
    type: string;
    unique_users: boolean;

    breakdown: string;
    filters: Filter[];

    start_time: string;
    end_time: string;
};

export type Filter = {
    key: string;
    values: string[];
};