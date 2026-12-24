import * as React from "react";
import { Utils } from "../../Utils";
import { ChipSize, ChipVariant, EnumEvent } from "../../Enums";
import { Component, ComponentProps } from "../Component";
import { Icon, IconProps } from "../Common/Icon";

import "./css/Chip.scss";
import { IconButton } from "../Button";

/**
 * Chip's props
 */
export interface ChipProps extends ComponentProps {
	/**
	 * Chip's caption
	 */
	Text: string,
	/**
	 * Visual style of the chip (soft by default)
	 */
	Variant?: ChipVariant,
	/**
	 * Size of the chip (medium by default)
	 */
	Size?: ChipSize,
	/**
	 * Accent color of the chip, the background, text and border are derived from it
	 */
	Color?: string,
	/**
	 * Override the background color
	 */
	ChipColor?: string,
	/**
	 * Override the text color
	 */
	TextColor?: string,
	/**
	 * Override the text size (in px)
	 */
	TextSize?: number,
	/**
	 * Text in bold
	 */
	BoldText?: boolean,
	/**
	 * Tooltip's caption
	 */
	TooltipText?: string,
	/**
	 * Chip has a border ?
	 */
	HasBorder?: boolean,
	/**
	 * Icon class displayed before the text
	 */
	StartIconClass?: string,
	/**
	 * Show a colored dot before the text (ignored when a start icon is set)
	 */
	ShowDot?: boolean,
	/**
	 * Show a remove button, see OnRemove
	 */
	Removable?: boolean,
	/**
	 * Called when the remove button is clicked
	 */
	OnRemove?: (props: ChipProps) => void,
	/**
	 * The chip is selected, it also makes the chip a toggle button
	 */
	Selected?: boolean,
	/**
	 * Disable the chip
	 */
	Disabled?: boolean,
}

const VARIANT_CLASSES: Record<ChipVariant, string> = {
	[ChipVariant.Soft]: "Chip-soft",
	[ChipVariant.Filled]: "Chip-filled",
	[ChipVariant.Outline]: "Chip-outline",
};

const SIZE_CLASSES: Record<ChipSize, string> = {
	[ChipSize.Small]: "Chip-sm",
	[ChipSize.Medium]: "Chip-md",
	[ChipSize.Large]: "Chip-lg",
};

const ICON_SIZES: Record<ChipSize, number> = {
	[ChipSize.Small]: 12,
	[ChipSize.Medium]: 14,
	[ChipSize.Large]: 16,
};

/**
 * Chip component, useful for show short informations, tags or filters
 */
export class Chip<Props extends ChipProps> extends Component<Props & ChipProps, {}> {
	render() {
		const isClickable = this.IsClickable();

		return (
			<div
				id={this.GetOwnContainerId()}
				className={this.GetChipClassName()}
				style={this.GetChipStyle()}
				title={this.props.TooltipText}
				role={isClickable ? "button" : undefined}
				tabIndex={isClickable ? 0 : undefined}
				aria-pressed={isClickable && this.props.Selected !== undefined ? this.props.Selected : undefined}
				aria-disabled={this.props.Disabled ? true : undefined}
				onClick={this.OnChipClick}
				onKeyDown={this.OnChipKeyDown}
				onMouseEnter={this.ExecuteFunction(EnumEvent.MouseEnter)}
				onMouseLeave={this.ExecuteFunction(EnumEvent.MouseLeave)}
			>
				{this.GetChipLeading()}
				<span id={this.props.Id} className="Chip-Label">{this.props.Text}</span>
				{this.GetRemoveButton()}
			</div>
		);
	}

	private IsClickable = () => {
		return !this.props.Disabled
			&& (!!this.props.Events?.has(EnumEvent.Click) || this.props.Selected !== undefined);
	}

	private GetChipClassName = () => {
		const classes: Array<string> = [
			"Chip-React",
			VARIANT_CLASSES[this.props.Variant ?? ChipVariant.Soft],
			SIZE_CLASSES[this.GetSize()],
			...this.GetOwnCssClasses(),
		];

		if (this.props.HasBorder) {
			classes.push("hasBorder");
		}
		if (this.IsClickable()) {
			classes.push("Chip-clickable");
		}
		if (this.props.Selected) {
			classes.push("Chip-selected");
		}
		if (this.props.Disabled) {
			classes.push("Chip-disabled");
		}

		return classes.join(" ");
	}

	private GetChipStyle = () => {
		const cssStyles: Record<string, string | number> = {};

		if (Utils.IsNotEmpty(this.props.Color)) {
			cssStyles["--chip-color"] = this.props.Color!;
		}
		if (Utils.IsNotEmpty(this.props.ChipColor)) {
			cssStyles["--chip-bg"] = this.props.ChipColor!;
		}
		if (Utils.IsNotEmpty(this.props.TextColor)) {
			cssStyles["--chip-fg"] = this.props.TextColor!;
		}
		if (Utils.IsNotEmpty(this.props.TextSize) && this.props.TextSize! > 0) {
			cssStyles["--chip-font-size"] = `${this.props.TextSize}px`;
		}
		if (this.props.BoldText) {
			cssStyles["--chip-font-weight"] = 700;
		}

		return cssStyles as React.CSSProperties;
	}

	private GetSize = () => {
		return this.props.Size ?? ChipSize.Medium;
	}

	private GetChipLeading = () => {
		if (Utils.IsNotEmpty(this.props.StartIconClass)) {
			return this.GetIcon(this.props.StartIconClass!, "Start");
		}
		if (this.props.ShowDot) {
			return <span className="Chip-Dot" aria-hidden="true"/>;
		}

		return undefined;
	}

	private GetRemoveButton = () => {
		if (!this.props.Removable) {
			return undefined;
		}

		return (
			<IconButton
				Id={`${this.props.Id}Remove`}
				Name={`${this.props.Name}Remove`}
				CssClass={new Set(["Chip-Remove"])}
				Caption="Remove"
				IconClass="icon-cross"
				IconColor="currentColor"
				IconSize={ICON_SIZES[this.GetSize()]}
				Disabled={this.props.Disabled}
				Events={new Map([[EnumEvent.Click, this.OnRemoveClick]])}
			/>
		);
	}

	private GetIcon = (iconClass: string, suffix: string) => {
		const iconProps: IconProps = {
			IconClass: iconClass,
			IconColor: "currentColor",
			IconSize: ICON_SIZES[this.GetSize()],
			Id: `${this.props.Id}${suffix}Icon`,
			Name: `${this.props.Name}${suffix}Icon`,
		};

		return <Icon {...iconProps}/>;
	}

	private OnChipClick = (event: React.MouseEvent) => {
		if (this.props.Disabled) {
			event.preventDefault();
			event.stopPropagation();
		} else {
			this.ExecuteFunction(EnumEvent.Click)(event);
		}
	}

	private OnChipKeyDown = (event: React.KeyboardEvent) => {
		if (this.IsClickable() && event.target === event.currentTarget
			&& (event.key === "Enter" || event.key === " ")) {
			event.preventDefault();
			this.ExecuteFunction(EnumEvent.Click)(event);
		}
	}

	private OnRemoveClick = (_props: unknown, _state: unknown, _eventData: unknown, event: React.MouseEvent) => {
		event.stopPropagation();
		this.props.OnRemove?.(this.props);
	}
}
