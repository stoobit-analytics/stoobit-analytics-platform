export type BarChartData = {
groups: BarChartValueGroup[],
name: string
};

type BarChartValue = {
value: number,
name: string
};

type BarChartValueGroup = {
    values: BarChartValue[],
    name: string
};