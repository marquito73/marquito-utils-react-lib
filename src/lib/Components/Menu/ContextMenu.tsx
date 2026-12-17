import * as React from "react";
import { createPortal } from "react-dom";
import { Component, ComponentProps } from "../Component";
import "./css/ContextMenu.scss";
import { Button } from "../Button";
import { ButtonSize, ButtonVariant, EnumEvent } from "../../Enums";

/**
 * Context menu item for the context menu component.
 */
export interface ContextMenuItemProps extends ComponentProps {
    /**
     * Caption of the item
     */
    Caption: string,
    /**
     * Optional icon class (ex: "icon-pencil")
     */
    IconClass?: string,
    /**
     * Visual style of the item button (ghost by default)
     */
    Variant?: ButtonVariant,
    /**
     * Override the caption (and icon) color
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
     * Disable the item
     */
    Disabled?: boolean,
    /**
     * Function called when the item is clicked
     */
    OnClick: () => void,
}

/**
 * Context menu component that displays a list of context menu items at a specified position.
 */
export interface ContextMenuProps extends ComponentProps {
    /**
     * Actions of the menu
     */
    Items: Array<ContextMenuItemProps>,
    /**
     * Horizontal position (viewport coordinates)
     */
    X: number,
    /**
     * Vertical position (viewport coordinates)
     */
    Y: number,
    /**
     * Called when the menu must be closed (outside click, escape, scroll, item click)
     */
    OnClose: () => void,
}

/**
 * State for the context menu component, including its position.
 */
interface ContextMenuState {
    X: number,
    Y: number,
}

/**
 * Margin to keep the context menu within the viewport.
 */
const VIEWPORT_MARGIN = 8;

/**
 * Context menu component that renders a list of context menu items at a specified position and handles outside interactions.
 */
export class ContextMenu<Props extends ContextMenuProps> extends Component<Props & ContextMenuProps, ContextMenuState> {
    private menuRef = React.createRef<HTMLDivElement>();

    constructor(props: Props & ContextMenuProps) {
        super(props);

        this.AddCssClass("ContextMenu-React");

        this.state = {
            X: this.props.X,
            Y: this.props.Y,
        };
    }

    componentDidMount() {
        super.componentDidMount();

        document.addEventListener("mousedown", this.HandleOutsideEvent, true);
        document.addEventListener("keydown", this.HandleKeyDown, true);
        window.addEventListener("resize", this.props.OnClose);
        window.addEventListener("scroll", this.HandleScroll, true);

        this.KeepInViewport();
    }

    componentWillUnmount() {
        super.componentWillUnmount();

        document.removeEventListener("mousedown", this.HandleOutsideEvent, true);
        document.removeEventListener("keydown", this.HandleKeyDown, true);
        window.removeEventListener("resize", this.props.OnClose);
        window.removeEventListener("scroll", this.HandleScroll, true);
    }

    render() {
        return createPortal(
            <div
                id={this.GetOwnContainerId()}
                {...this.props.Attributes}
                ref={this.menuRef}
                className={this.GetOwnCssClass()}
                role="menu"
                style={{ left: this.state.X, top: this.state.Y }}
            >
                {this.props.Items.map(this.GetItem)}
            </div>,
            document.body
        );
    }

    private GetItem = (item: ContextMenuItemProps) => {
        return (
            <Button
                key={item.Id}
                Id={item.Id}
                Name={item.Id}
                Caption={item.Caption}
                StartIconClass={item.IconClass}
                Variant={item.Variant ?? ButtonVariant.Ghost}
                CaptionColor={item.CaptionColor}
                BackgroundColor={item.BackgroundColor}
                BorderColor={item.BorderColor}
                Size={ButtonSize.Small}
                FullWidth={true}
                CssClass={new Set(["ContextMenuItem"])}
                Disabled={item.Disabled}
                Attributes={new Map()}
                Events={new Map([[EnumEvent.Click, () => this.HandleItemClick(item)]])}
            />
        );
    }

    private HandleItemClick = (item: ContextMenuItemProps) => {
        this.props.OnClose();
        item.OnClick();
    }

    private HandleOutsideEvent = (e: Event) => {
        const target = e.target instanceof Element ? e.target : null;
        // The trigger button toggles the menu itself
        if (!this.menuRef.current?.contains(target) && !target?.closest("[data-contextmenu-trigger]")) {
            this.props.OnClose();
        }
    }

    private HandleScroll = (e: Event) => {
        // Scrolling the menu itself must not close it
        if (!(e.target instanceof Node && this.menuRef.current?.contains(e.target))) {
            this.props.OnClose();
        }
    }

    private HandleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
            this.props.OnClose();
        }
    }

    private KeepInViewport = () => {
        const menu = this.menuRef.current;
        if (menu) {
            const rect = menu.getBoundingClientRect();
            const x = Math.max(VIEWPORT_MARGIN, Math.min(this.state.X, window.innerWidth - rect.width - VIEWPORT_MARGIN));
            const y = Math.max(VIEWPORT_MARGIN, Math.min(this.state.Y, window.innerHeight - rect.height - VIEWPORT_MARGIN));

            if (x !== this.state.X || y !== this.state.Y) {
                this.setState({ X: x, Y: y });
            }
        }
    }
}
