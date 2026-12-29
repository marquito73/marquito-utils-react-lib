import React from "react";
import { EnumEvent, EnumInputType, Icon, TextBox } from "../../lib";
import { OptionProps } from "../../lib/Components/Select/Option";
import { SelectListBox } from "../../lib/Components/Select/SelectListBox";

const ICON_SELECTOR = /^\.(icon-[a-z0-9-]+)::?before$/i;
const V2_PREFIX = "icon-v2-";

// Collects every icon class declared in the loaded stylesheets, so the showcase never gets out of sync with the fonts
const collectIconClasses = (): Array<string> => {
    const classes = new Set<string>();

    Array.from(document.styleSheets).forEach(sheet => {
        let rules: CSSRuleList;
        try {
            rules = sheet.cssRules;
        } catch {
            return;
        }

        Array.from(rules).forEach(rule => {
            const selector = (rule as CSSStyleRule).selectorText;
            const match = selector ? ICON_SELECTOR.exec(selector) : null;
            if (match) {
                classes.add(match[1]);
            }
        });
    });

    return Array.from(classes);
}

type IconGroup = "all" | "v1" | "v2";

const GROUP_OPTIONS: Array<OptionProps> = [
    { Caption: "All fonts", Value: "all" },
    { Caption: "marquito", Value: "v1" },
    { Caption: "marquito-v2", Value: "v2" },
].map(({ Caption, Value }) => ({
    Caption,
    Value,
    Selected: Value === "all",
    CheckType: EnumInputType.Select,
    Id: `optIconGroup${Value}`,
    Name: "optIconGroup",
}));

export const TestIconShowcase = () => {
    const [classes, setClasses] = React.useState<Array<string>>([]);
    const [search, setSearch] = React.useState("");
    const [group, setGroup] = React.useState<IconGroup>("all");
    const [size, setSize] = React.useState(28);
    const [color, setColor] = React.useState("#1f2937");
    const [copied, setCopied] = React.useState("");

    React.useEffect(() => setClasses(collectIconClasses()), []);

    const isV2 = (cls: string) => cls.startsWith(V2_PREFIX);

    const term = search.trim().toLowerCase();
    const visible = classes.filter(cls =>
        (group === "all" || (group === "v2") === isV2(cls)) && cls.toLowerCase().includes(term));

    const copy = (cls: string) => {
        navigator.clipboard?.writeText(cls);
        setCopied(cls);
    };

    const searchEvents = new Map<EnumEvent, Function>([
        [EnumEvent.Change, (_props: unknown, state: { Value: string }) => setSearch(state.Value)],
    ]);
    const groupEvents = new Map<EnumEvent, Function>([
        [EnumEvent.Change, (_props: unknown, _state: unknown, data: { Value: string }) => setGroup((data.Value || "all") as IconGroup)],
    ]);

    const controlStyle: React.CSSProperties = { display: "flex", alignItems: "center", columnGap: "0.5rem" };

    return (
        <div style={{ display: "flex", flexDirection: "column", rowGap: "1rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", columnGap: "1.5rem", rowGap: "0.75rem", alignItems: "center" }}>
                <div style={{ minWidth: "16rem" }}>
                    <TextBox
                        Id="txtIconSearch"
                        Name="txtIconSearch"
                        Type="text"
                        Value=""
                        PlaceHolder="Search an icon..."
                        Events={searchEvents}
                    />
                </div>
                <div style={{ minWidth: "12rem" }}>
                    <SelectListBox
                        Id="slbIconGroup"
                        Name="slbIconGroup"
                        Options={GROUP_OPTIONS}
                        SelectedValue="all"
                        PlaceHolder="Font"
                        Events={groupEvents}
                    />
                </div>
                <label style={controlStyle}>
                    Size {size}px
                    <input type="range" min={12} max={64} value={size} onChange={e => setSize(Number(e.target.value))}/>
                </label>
                <label style={controlStyle}>
                    Color
                    <input type="color" value={color} onChange={e => setColor(e.target.value)}/>
                </label>
                <span style={{ color: "#6b7280" }}>
                    {visible.length} / {classes.length} icon(s) shown{copied ? ` - copied: ${copied}` : " - click an icon to copy its class"}
                </span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))", gap: "0.5rem" }}>
                {visible.map(cls => (
                    <div
                        key={cls}
                        title={cls}
                        onClick={() => copy(cls)}
                        style={{
                            display: "flex", flexDirection: "column", alignItems: "center", rowGap: "0.5rem",
                            padding: "0.75rem 0.5rem", border: "1px solid #e5e7eb", borderRadius: "0.5rem",
                            cursor: "pointer", overflow: "hidden",
                        }}
                    >
                        <Icon Id={`icon-${cls}`} Name={`icon-${cls}`} IconClass={cls} IconColor={color} IconSize={size}/>
                        <span style={{ fontSize: "0.7rem", color: "#4b5563", textAlign: "center", wordBreak: "break-all" }}>{cls}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
