import React, { useState } from "react";
import { ChipProps, Chip } from "../../lib";
import { ChipSize, ChipVariant, EnumEvent } from "../../lib/Enums";

export const TestChip = (chipColor: string) => {
    // Chip
    const chipProps: ChipProps = {
        TooltipText: "Typescript language",
        HasBorder: true,
        ChipColor: chipColor,
        Text: "Typescript",
        BoldText: false,
        TextColor: "#0f766e",
        Id: "chipTest",
        Name: "chipTest",
        CssClass: new Set<string>(),
        Attributes: new Map(),
        Events: new Map(),
    };

    return (
        <Chip {...chipProps}/>
    );
}

const rowStyle: React.CSSProperties = { display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" };

export const TestChipShowcase = () => {
    const [tags, setTags] = useState<Array<string>>(["React", "TypeScript", "Sass", "Rollup"]);
    const [filters, setFilters] = useState<Set<string>>(new Set(["Design"]));
    const [clicks, setClicks] = useState<number>(0);

    const chip = (key: string, props: Partial<ChipProps> = {}) => (
        <Chip key={key} Id={`chipShowcase${key}`} Name={`chipShowcase${key}`} Text={key} {...props}/>
    );

    const toggleFilter = (filter: string) => {
        const next = new Set(filters);
        if (!next.delete(filter)) {
            next.add(filter);
        }
        setFilters(next);
    };

    const clickEvents = new Map<EnumEvent, Function>([[EnumEvent.Click, () => setClicks(clicks + 1)]]);

    return (
        <div style={{ display: "flex", flexDirection: "column", rowGap: "1rem" }}>
            <div style={rowStyle}>
                {chip("Soft", { Variant: ChipVariant.Soft })}
                {chip("Filled", { Variant: ChipVariant.Filled })}
                {chip("Outline", { Variant: ChipVariant.Outline })}
            </div>
            <div style={rowStyle}>
                {chip("Indigo", { Color: "#4f46e5" })}
                {chip("Teal", { Color: "#0d9488" })}
                {chip("Amber", { Color: "#d97706" })}
                {chip("Rose", { Color: "#e11d48" })}
                {chip("Slate", { Color: "#475569" })}
                {chip("Filled rose", { Color: "#e11d48", Variant: ChipVariant.Filled })}
                {chip("Outline teal", { Color: "#0d9488", Variant: ChipVariant.Outline })}
            </div>
            <div style={rowStyle}>
                {chip("Small", { Size: ChipSize.Small })}
                {chip("Medium", { Size: ChipSize.Medium })}
                {chip("Large", { Size: ChipSize.Large })}
            </div>
            <div style={rowStyle}>
                {chip("Online", { Color: "#16a34a", ShowDot: true })}
                {chip("Away", { Color: "#d97706", ShowDot: true })}
                {chip("Offline", { Color: "#64748b", ShowDot: true, Variant: ChipVariant.Outline })}
                {chip("Favorite", { Color: "#e11d48", StartIconClass: "icon-heart" })}
                {chip("Hot", { Color: "#ea580c", StartIconClass: "icon-fire", Variant: ChipVariant.Filled })}
                {chip("Verified", { Color: "#2563eb", StartIconClass: "icon-checkmark", Variant: ChipVariant.Outline })}
            </div>
            <div style={rowStyle}>
                {tags.map(tag => chip(tag, {
                    Removable: true,
                    OnRemove: () => setTags(tags.filter(t => t !== tag)),
                }))}
                {tags.length === 0 && <span style={{ color: "#6b7280" }}>No more tags, reload the page.</span>}
            </div>
            <div style={rowStyle}>
                {["Design", "Development", "Marketing", "Sales"].map(filter => chip(filter, {
                    Selected: filters.has(filter),
                    Events: new Map<EnumEvent, Function>([[EnumEvent.Click, () => toggleFilter(filter)]]),
                }))}
            </div>
            <div style={rowStyle}>
                {chip(`Clicked ${clicks} times`, { Events: clickEvents, StartIconClass: "icon-star-full", Color: "#d97706" })}
                {chip("Disabled", { Disabled: true, Events: clickEvents })}
                {chip("Disabled removable", { Disabled: true, Removable: true, Color: "#e11d48" })}
                {chip("A very long chip caption that gets truncated when the container is too narrow", { Color: "#0d9488" })}
            </div>
        </div>
    );
}
