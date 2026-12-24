import React, {useState} from "react";
import { Component, ComponentProps } from "../Component";
import { Utils } from "../../Utils";
import { EnumEvent } from "../../Enums";
import "./css/IconButton.scss";
import { AbstractButton, AbstractButtonProps } from "./AbstractButton";
import { Icon, IconProps } from "../Common/Icon";

export interface IconButtonProps extends AbstractButtonProps {
    IconClass: string,
    IconColor: string
    IconSize: number,
}

export class IconButton<Props extends IconButtonProps> extends AbstractButton<Props & IconButtonProps> {
	constructor(props: Props & IconButtonProps) {
		super(props);
		this.AddCssClass("IconButton-React");
	}
    render() {
        const link = this.GetLink();
        const content = this.GetButtonIcon();

        return (
            <div
                id={this.GetOwnContainerId()}
				className={this.IsDisabled() ? `${this.GetOwnCssClass()} disabled` : this.GetOwnCssClass()}
            >
                {link !== undefined ? (
                    <a
                        title={this.props.Caption}
                        aria-label={this.props.Caption}
                        href={this.IsInactive() ? undefined : link}
                        rel={this.GetRel()}
                        target={this.GetTarget()}
                        onClick={this.OnButtonClick}
                        onMouseEnter={this.ExecuteFunction(EnumEvent.MouseEnter)}
                    >
                        {content}
                    </a>
                ) : (
                    <button
                        type="button"
                        title={this.props.Caption}
                        aria-label={this.props.Caption}
                        disabled={this.IsDisabled()}
                        aria-busy={this.props.Loading ? true : undefined}
                        onClick={this.OnButtonClick}
                        onMouseEnter={this.ExecuteFunction(EnumEvent.MouseEnter)}
                    >
                        {content}
                    </button>
                )}
            </div>
        );
    }

    private GetButtonIcon = () => {
        const iconProps: IconProps = {
            IconClass: this.props.IconClass,
            IconColor: this.props.IconColor,
            Id: this.props.Id + "Icon",
            Name: this.props.Name + "Icon",
            CssClass: new Set<string>(),
            Attributes: new Map(),
            Events: new Map(),
            IconSize: this.props.IconSize,
        }

        return (
            <Icon {...iconProps}/>
        );
    }
}