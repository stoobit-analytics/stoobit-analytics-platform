import React, {ReactNode, useState} from "react";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Collapse,
    Stack,
} from "@mui/material";
import { ChevronRightRounded } from "@mui/icons-material";


export interface Column<T> {
    label: string;
    field: keyof T;
    hiddenOn?: "xs" | "sm" | "md" | "lg" | "xl";
}

export interface SATableProps<T> {
    columns: Column<T>[];
    data: T[];
    renderExpanded?: (row: T) => ReactNode;
}

export function SATable<T>({ columns, data, renderExpanded }: SATableProps<T>) {
    const [expandedRow, setExpandedRow] = useState<number | null>(null);

    const handleRowClick = (index: number) => {
        setExpandedRow(expandedRow === index ? null : index);
    };

    return (
        <TableContainer>
            <Table>
                <TableHead>
                    <TableRow>
                        {columns.map((col) => (
                            <TableCell
                                key={String(col.field)}
                                sx={(theme) =>
                                    col.hiddenOn
                                        ? {
                                            [theme.breakpoints.down(col.hiddenOn)]: {
                                                display: "none",
                                            },
                                        }
                                        : {}
                                }
                            >
                                {col.label}
                            </TableCell>
                        ))}
                        {renderExpanded && <TableCell />}
                    </TableRow>
                </TableHead>

                <TableBody>
                    {data.map((row, index) => (
                        <React.Fragment key={index}>
                            <TableRow
                                onClick={() => handleRowClick(index)}
                                sx={{
                                    cursor: renderExpanded ? "pointer" : "default",
                                    "&:hover": { backgroundColor: "rgba(0,0,0,0.04)" },
                                }}
                            >
                                {columns.map((col) => (
                                    <TableCell
                                        key={String(col.field)}
                                        sx={(theme) =>
                                            col.hiddenOn
                                                ? {
                                                    [theme.breakpoints.down(col.hiddenOn)]: {
                                                        display: "none",
                                                    },
                                                }
                                                : {}
                                        }
                                    >
                                        {String(row[col.field])}
                                    </TableCell>
                                ))}

                                {renderExpanded && (
                                    <TableCell>
                                        <ChevronRightRounded
                                            sx={{
                                                transition: "transform 0.3s ease",
                                                transform:
                                                    expandedRow === index
                                                        ? "translateY(4.5px) rotate(90deg)"
                                                        : "translateY(4.5px) rotate(0deg)",
                                                color: "grey.400",
                                                marginTop: 0,
                                            }}
                                        />
                                    </TableCell>
                                )}
                            </TableRow>

                            {renderExpanded && (
                                <TableRow>
                                    <TableCell colSpan={columns.length + 1} sx={{ padding: 0 }}>
                                        <Collapse in={expandedRow === index} timeout="auto" unmountOnExit>
                                            <Stack direction="column" sx={{ padding: 2 }} spacing={4.5}>
                                                {renderExpanded(row)}
                                            </Stack>
                                        </Collapse>
                                    </TableCell>
                                </TableRow>
                            )}
                        </React.Fragment>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    );
}