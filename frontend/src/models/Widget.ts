export type Widget = {
    type: string;
    
    breakdown: Tag;
    filters: Tag[];

    start_time: string;
    end_time: string;
};

export type Tag = {
    key: string;
    values: string[];
};