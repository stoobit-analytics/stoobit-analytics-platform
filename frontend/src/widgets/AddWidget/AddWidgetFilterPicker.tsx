import React, { useEffect, useState } from 'react';
import { Tag, Widget } from '../../models/Widget';
import AddWidgetBreakdownPicker from './AddWidgetBreakdownPicker';
import AddWidgetFilterValuesPicker from './AddWidgetFilterValuesPicker';

interface CenterSheetProps {
    open: boolean; onClose: () => void;
    width?: number | string;

    widget: Widget;
    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    defaultFilter?: Tag;
}

export default function AddWidgetFilterPicker({
    open, onClose,
    widget, setWidget,
    defaultFilter,
    width = 500, ...rest

}: CenterSheetProps) {
    const [values, setValues] = useState("");
    const [filter, setFilter] = useState<Tag>({
        key: "",
        values: []
    });

    const [showKeyPicker, setShowKeyPicker] = useState(false);
    const [showValuesPicker, setShowValuesPicker] = useState(false);

    useEffect(() => {
        if (open) {
            if (defaultFilter) {
                setShowValuesPicker(true);
                setShowKeyPicker(false);

                setFilter(defaultFilter);
                setValues(defaultFilter.values.join(", "));
            } else {
                setShowKeyPicker(true);
                setShowValuesPicker(false);

                setValues("");
                setFilter({
                    key: "",
                    values: []
                });
            }
        }
    }, [defaultFilter, open])


    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (defaultFilter) {
            setWidget(prev => ({
                ...prev,
                filters: prev.filters.filter(f => f.key !== defaultFilter.key)
            }));
        }

        setWidget(prev => ({
            ...prev,
            filters: [...prev.filters, filter],
        }));

        onClose();
    }

    return (
        <div>
            <AddWidgetBreakdownPicker
                title={"Filters"}
                open={showKeyPicker}
                onSelection={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(true);
                }}
                onClose={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);

                    onClose()
                }}
                selection={filter.key}
                update={(value) => setFilter({ ...filter, key: value })}
            />
            <AddWidgetFilterValuesPicker
                title={"Filters"}
                open={showValuesPicker}
                onSelection={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);
                }}
                onClose={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);

                    onClose()
                }}
                selection={"defaultcity"}
                update={(value) => setFilter({ ...filter, key: value })}
            />
        </div>
    );
}
