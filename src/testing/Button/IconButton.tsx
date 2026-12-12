import React from "react";
import { IconButton, IconButtonProps} from "../../lib";
import { EnumEvent } from "../../lib/Enums";


export const TestIconButton = (id: string, caption: string, iconClass: string, iconColor: string, link: string, 
    openInNewTab: boolean, events: Map<EnumEvent, Function>) => {

    // Button
    const btnProps: IconButtonProps = {
        IconClass: iconClass,
        IconColor: iconColor,
        Caption: caption,
        Link: link,
        OpenInNewTab: openInNewTab,
        Id: id,
        Name: id,
        CssClass: new Set<string>(),
        Attributes: new Map(),
        Events: events
    };

    return (
        <IconButton {...btnProps}/>
    );
}