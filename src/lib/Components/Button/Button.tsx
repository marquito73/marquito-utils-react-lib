import React from "react";
import { Utils } from "../../Utils";
import { ButtonSize, ButtonVariant, EnumEvent } from "../../Enums";
import { Icon, IconProps } from "../Common/Icon";
import "./css/Button.scss";
import { AbstractButton, AbstractButtonProps } from "./AbstractButton";
import { ButtonAlign } from "../../Enums/ButtonAlign";

export interface ButtonProps extends AbstractButtonProps {
    /**
     * Visual style of the button (primary by default)
     */
    Variant?: ButtonVariant,
    /**
     * Size of the button (medium by default)
     */
    Size?: ButtonSize,
    /**
     * Alignment of the button (left, center, right)
     */
    Align?: ButtonAlign,
    /**
     * The button takes the full width of its container
     */
    FullWidth?: boolean,
    /**
     * Icon class displayed before the caption
     */
    StartIconClass?: string,
    /**
     * Icon class displayed after the caption
     */
    EndIconClass?: string,
    /**
     * Caption in bold
     */
    BoldCaption?: boolean,
    /**
     * Override the caption color
     */
    CaptionColor?: string,
    /**
     * Override the background color
     */
    BackgroundColor?: string,
    /**
     * Override the border color
     */
    BorderColor?: string,
    /**
     * Override the caption size (in px)
     */
    CaptionSize?: number,
    /**
     * Indicates if the button is a submit button
     */
    IsSubmit?: boolean,
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
    [ButtonVariant.Primary]: "Button-primary",
    [ButtonVariant.Secondary]: "Button-secondary",
    [ButtonVariant.Outline]: "Button-outline",
    [ButtonVariant.Ghost]: "Button-ghost",
    [ButtonVariant.Danger]: "Button-danger",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
    [ButtonSize.Small]: "Button-sm",
    [ButtonSize.Medium]: "Button-md",
    [ButtonSize.Large]: "Button-lg",
};

const ICON_SIZES: Record<ButtonSize, number> = {
    [ButtonSize.Small]: 14,
    [ButtonSize.Medium]: 16,
    [ButtonSize.Large]: 20,
};

const ALIGN_CLASSES: Record<ButtonAlign, string> = {
    [ButtonAlign.Left]: "Button-left",
    [ButtonAlign.Center]: "Button-center",
    [ButtonAlign.Right]: "Button-right",
};

export class Button<Props extends ButtonProps> extends AbstractButton<Props & ButtonProps> {
    render() {
        const link = this.GetLink();
        const commonProps = {
            id: this.GetOwnContainerId(),
            className: this.GetButtonClassName(),
            style: this.GetButtonStyle(),
            onClick: this.OnButtonClick,
            onMouseEnter: this.ExecuteFunction(EnumEvent.MouseEnter),
            onMouseLeave: this.ExecuteFunction(EnumEvent.MouseLeave),
            "aria-busy": this.props.Loading ? true : undefined,
            "aria-disabled": this.IsInactive() ? true : undefined,
        };

        if (link !== undefined) {
            return (
                <a
                    {...commonProps}
                    href={this.IsDisabled() ? undefined : link}
                    rel={this.GetRel()}
                    target={this.GetTarget()}
                >
                    {this.GetButtonContent()}
                </a>
            );
        }

        return (
            <button
                {...commonProps}
                type={this.props.IsSubmit ? "submit" : "button"}
                disabled={this.IsDisabled()}
            >
                {this.GetButtonContent()}
            </button>
        );
    }

    protected GetButtonClassName = () => {
        const classes: Array<string> = [
            "Button-React",
            VARIANT_CLASSES[this.props.Variant ?? ButtonVariant.Primary],
            SIZE_CLASSES[this.GetSize()],
            ALIGN_CLASSES[this.props.Align ?? ButtonAlign.Center],
            ...this.GetOwnCssClasses(),
        ];

        if (this.props.FullWidth) {
            classes.push("Button-full");
        }
        if (this.IsDisabled()) {
            classes.push("Button-disabled");
        }
        if (this.props.Loading) {
            classes.push("Button-loading");
        }

        return classes.join(" ");
    }

    protected GetButtonStyle = () => {
        const cssStyles: Record<string, string | number> = {};

        this.SetStyleVariable(cssStyles, "--btn-bg", this.props.BackgroundColor);
        this.SetStyleVariable(cssStyles, "--btn-border", this.props.BorderColor);
        this.SetStyleVariable(cssStyles, "--btn-color", this.props.CaptionColor);

        if (Utils.IsNotEmpty(this.props.CaptionSize) && this.props.CaptionSize! > 0) {
            cssStyles["--btn-font-size"] = `${this.props.CaptionSize}px`;
        }
        if (this.props.BoldCaption) {
            cssStyles["--btn-font-weight"] = 700;
        }

        return cssStyles as React.CSSProperties;
    }

    // "none" is accepted as an alias of "transparent" for colors
    private SetStyleVariable = (cssStyles: Record<string, string | number>, name: string, color?: string) => {
        if (Utils.IsNotEmpty(color)) {
            cssStyles[name] = color === "none" ? "transparent" : color!;
        }
    }

    private GetSize = () => {
        return this.props.Size ?? ButtonSize.Medium;
    }

    protected GetButtonContent = () => {
        return (
            <span id={this.props.Id} className="Button-Content">
                {this.props.Loading
                    ? <span className="Button-Spinner" aria-hidden="true"/>
                    : this.GetButtonIcon(this.props.StartIconClass, "Start")}
                {Utils.IsNotEmpty(this.props.Caption) && <span className="Button-Caption">{this.props.Caption}</span>}
                {this.GetButtonIcon(this.props.EndIconClass, "End")}
            </span>
        );
    }

    private GetButtonIcon = (iconClass: string | undefined, position: string) => {
        if (Utils.IsEmpty(iconClass)) {
            return undefined;
        }

        const iconProps: IconProps = {
            IconClass: iconClass!,
            IconColor: "currentColor",
            IconSize: ICON_SIZES[this.GetSize()],
            Id: this.props.Id + position + "Icon",
            Name: this.props.Name + position + "Icon",
        }

        return (
            <Icon {...iconProps}/>
        );
    }
}