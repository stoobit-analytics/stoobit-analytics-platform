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
                title={"Filters"}
                open={showValuesPicker}
                onSelection={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);

                    onClose()
                }}
                onClose={() => {
                    setShowKeyPicker(false);
                    setShowValuesPicker(false);

                    onClose()
                }}
                selection={"name"}
                update={(value) => setFilter({ ...filter, key: value })}
                setFilter={setFilter}
                filter={filter}
                defaultFilter={defaultFilter}
                widget={widget}
                setWidget={setWidget}
            />
        </div>
    );
}
