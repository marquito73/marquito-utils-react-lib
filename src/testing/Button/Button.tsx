import React from "react";
import { Button, ButtonProps } from "../../lib";
import { ButtonSize, ButtonVariant, EnumEvent } from "../../lib/Enums";


export const TestButton = (id: string, caption: string, captionColor: string, backgroundColor: string, 
    borderColor: string, captionSize: number, link: string, openInNewTab: boolean, events: Map<EnumEvent, Function>) => {

    // Button
    const btnProps: ButtonProps = {
        Variant: ButtonVariant.Outline,
        Caption: caption,
        BoldCaption: true,
        CaptionColor: captionColor,
        BackgroundColor: backgroundColor,
        BorderColor: borderColor,
        CaptionSize: captionSize,
        Link: link,
        OpenInNewTab: openInNewTab,
        Id: id,
        Name: id,
        CssClass: new Set<string>(),
        Attributes: new Map(),
        Events: events
    };

    //chkProps.Events.set("OnCheck", "document.testCheck()");

    return (
        <Button {...btnProps}/>
    );
}

export const TestButtonShowcase = () => {
    const row = (props: Partial<ButtonProps>, key: string) => (
        <Button key={key} Id={`btnShowcase${key}`} Name={`btnShowcase${key}`} Caption={key} {...props}/>
    );

    return (
        <div style={{ display: "flex", flexDirection: "column", rowGap: "1rem" }}>
            <div style={{ display: "flex", columnGap: "0.75rem", alignItems: "center" }}>
                {row({ Variant: ButtonVariant.Primary }, "Primary")}
                {row({ Variant: ButtonVariant.Secondary }, "Secondary")}
                {row({ Variant: ButtonVariant.Outline }, "Outline")}
                {row({ Variant: ButtonVariant.Ghost }, "Ghost")}
                {row({ Variant: ButtonVariant.Danger }, "Danger")}
            </div>
            <div style={{ display: "flex", columnGap: "0.75rem", alignItems: "center" }}>
                {row({ Size: ButtonSize.Small }, "Small")}
                {row({ Size: ButtonSize.Medium }, "Medium")}
                {row({ Size: ButtonSize.Large }, "Large")}
            </div>
            <div style={{ display: "flex", columnGap: "0.75rem", alignItems: "center" }}>
                {row({ StartIconClass: "icon-home" }, "StartIcon")}
                {row({ EndIconClass: "icon-cancel-circle" }, "EndIcon")}
                {row({ Loading: true }, "Loading")}
                {row({ Disabled: true }, "Disabled")}
                {row({ Link: "//www.google.fr", OpenInNewTab: true }, "Link")}
                {row({ BackgroundColor: "#0d9488" }, "Custom")}
            </div>
        </div>
    );
}