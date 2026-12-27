import React from "react";

import { Button, ButtonProps } from "../Button";
import { ButtonVariant, EnumEvent } from "../../Enums";
import CSS from 'csstype';
import { Selector, Utils } from "../../Utils";

export interface TabProps extends ButtonProps {
    OnClick: Function,
    /** Controls the active appearance when provided. */
    IsActive?: boolean,
}

export class Tab<Props extends TabProps> extends Button<Props & TabProps> {
    render() {
        this.AddCssClass("Tab-React");

        const cssStyles: CSS.Properties = {};
        if (this.props.BoldCaption) {
            cssStyles.fontWeight = "bold";
        }
        if (Utils.IsNotEmpty(this.props.CaptionColor)) {
            cssStyles.color = this.props.CaptionColor;
        }
        if (Utils.IsNotEmpty(this.props.CaptionSize)) {
            cssStyles.fontSize = this.props.CaptionSize + "px";
        }

        this.props.Events?.set(EnumEvent.Click, this.HandleClick);

        const cssClasses = this.GetOwnCssClasses();
        if (this.props.IsActive !== undefined) {
            const activeIndex = cssClasses.indexOf("active");
            if (activeIndex !== -1) {
                cssClasses.splice(activeIndex, 1);
            }
            if (this.props.IsActive) {
                cssClasses.push("active");
            }
        }

        return (
            <div
                id={this.GetOwnContainerId()}
                className={this.GetCssClass(cssClasses)}
                style={cssStyles}
            >
                {this.GetButton()}
            </div>
        );
    }

    private GetButton = () => {
        const btnProps: ButtonProps = {
            Variant: ButtonVariant.Ghost,
            Caption: this.props.Caption,
            BoldCaption: this.props.BoldCaption,
            CaptionColor: this.props.CaptionColor,
            BackgroundColor: this.props.BackgroundColor,
            BorderColor: this.props.BorderColor,
            CaptionSize: this.props.CaptionSize,
            Link: this.props.Link,
            OpenInNewTab: this.props.OpenInNewTab,
            Id: this.props.Id + "Tab",
            Name: this.props.Name + "Tab",
            CssClass: new Set<string>(),
            Attributes: new Map(),
            Events: this.props.Events
        }

        return (
            <Button {...btnProps}></Button>
        );
    }

    private HandleClick = () => {
        if (this.props.IsActive === undefined) {
            const tab: Selector = new Selector(`#${this.GetOwnContainerId()}.Tab-React`);
            tab.Parent().Children("").RemoveClass("active");
            tab.AddClass("active");
        }

        this.props.OnClick();
    }
}