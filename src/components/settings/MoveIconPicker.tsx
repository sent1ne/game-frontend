import { SearchPicker } from "@/components/shared/SearchPicker"

import {
    getMoveIconLabel,
    MOVE_ICONS,
    MOVE_ICON_NAMES,
    type MoveIconName,
} from "@/constants/move-icons"


interface MoveIconPickerProps {
    value: MoveIconName
    onChange: (icon: MoveIconName) => void
}

const ICON_OPTIONS = MOVE_ICON_NAMES.map((name) => ({
    id: name,
    label: getMoveIconLabel(name),
    icon: MOVE_ICONS[name],
    value: name,
}))

export function MoveIconPicker({
    value,
    onChange,
}: MoveIconPickerProps) {
    const SelectedIcon = MOVE_ICONS[value]

    return (
        <SearchPicker
            options={ICON_OPTIONS}
            onSelect={onChange}
            selectedId={value}
            placeholder="Search icons..."
            layout="grid"
        >
            <SelectedIcon
                className="size-5"
                stroke={1.5}
                aria-hidden="true"
            />

            <span className="sr-only">
                Change {value} icon
            </span>
        </SearchPicker>
    )
}