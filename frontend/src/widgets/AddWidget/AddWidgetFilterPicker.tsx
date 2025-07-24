import React, { useEffect, useState } from 'react';
import { Tag, Widget } from '../../models/Widget';
import AddWidgetBreakdownPicker from './AddWidgetBreakdownPicker';
import AddWidgetFilterValuesPicker from './AddWidgetFilterValuesPicker';

interface CenterSheetProps {
    open: boolean; onClose: () => void;
    width?: number | string;

    setWidget: React.Dispatch<React.SetStateAction<Widget>>;

    defaultFilter?: Tag;
}

export default function AddWidgetFilterPicker({
    open, onClose,
    setWidget,
    defaultFilter

}: CenterSheetProps) {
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
            } else {
                setShowKeyPicker(true);
                setShowValuesPicker(false);

                setFilter({
                    key: "",
                    values: []
                });
            }
        }
    }, [defaultFilter, open])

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
                open={showValuesPicker}
                onClose={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);

                    onClose()
                }}
                onBack={() => {
                    setShowValuesPicker(false);
                    setShowKeyPicker(true);

                    setFilter({ ...filter, key: removeDetail(filter.key) });
                }}
                setFilter={setFilter}
                filter={filter}
                defaultFilter={defaultFilter}
                setWidget={setWidget}
            />
        </div>
    );

    function removeDetail(value: string) {
        if (filter.key.startsWith("default")) {
            return "default";
        } else if (filter.key.startsWith("custom")) {
            return "custom";
        } else {
            return "";
        }
    }
}
