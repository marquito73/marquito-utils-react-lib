import React from "react";
import { Component, ComponentProps } from "../Component";
import { Utils } from "../../Utils";
import { EnumEvent } from "../../Enums";
import "./css/Button.scss";

export interface AbstractButtonProps extends ComponentProps {
    /**
     * Caption (also used as tooltip for icon buttons)
     */
    Caption: string,
    /**
     * Link to open when the button is clicked, a native button is rendered when empty
     */
    Link?: string,
    /**
     * Open the link in a new tab
     */
    OpenInNewTab?: boolean,
    /**
     * Disable the button
     */
    Disabled?: boolean,
    /**
     * Show a loading state, the button doesn't react to clicks while loading
     */
    Loading?: boolean
}

export abstract class AbstractButton<Props extends AbstractButtonProps> extends Component<Props & AbstractButtonProps, {}> {
    protected GetLink = () => {
        let link = undefined;

        if (Utils.IsNotEmpty(this.props.Link)) {
            link = this.props.Link;
        }

        return link;
    }

    protected GetTarget = () => {
        let target = undefined;

        if (this.props.OpenInNewTab) {
            target = "_blank";
        }

        return target;
    }

    protected GetRel = () => {
        return this.GetTarget() === "_blank" ? "noopener noreferrer" : undefined;
    }

    protected IsDisabled = () => {
        return !!this.props.Disabled;
    }

    protected IsInactive = () => {
        return this.IsDisabled() || !!this.props.Loading;
    }

    protected OnButtonClick = (event: React.MouseEvent) => {
        if (this.IsInactive()) {
            event.preventDefault();
            event.stopPropagation();
        } else {
            this.ExecuteFunction(EnumEvent.Click)(event);
        }
    }
}