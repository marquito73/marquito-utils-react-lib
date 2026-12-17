import * as React from "react";
import { Component, ComponentProps } from "../Component";
import { ContextMenu, ContextMenuItemProps } from "../Menu/ContextMenu";
import { Cell, CellProps } from "./Cell";
import { IconButton } from "../Button";
import { EnumEvent } from "../../Enums";

/**
 * Represents a row within the grid, including its cells and optional actions.
 */
export interface GridRowAction extends Omit<ContextMenuItemProps, "OnClick"> {
    /**
     * Function called with the row when the action is clicked
     */
    OnClick: (row: RowProps) => void,
}

export interface RowProps extends ComponentProps {
    /**
     * The number of the row within the grid.
     */
    RowNumber: number,
    /**
     * The cells contained within the row.
     */
    Cells: Array<CellProps>,
    /**
     * Actions displayed in the frozen actions cell (injected by the grid)
     */
    Actions?: Array<GridRowAction>
}

/**
 * State for the row component, including the position of the context menu if it is open.
 */
interface RowState {
    /**
     * The position of the context menu if it is open.
     */
    MenuPosition?: { X: number, Y: number }
}

/**
 * Row component for the grid, including its cells and optional actions.s
 */
export class Row<Props extends RowProps> extends Component<Props & RowProps, RowState> {
    constructor(props: Props & RowProps) {
        super(props);
        this.AddCssClass("GridRow-React");

        this.state = {};
    }

    render() {
        return (
            <tr 
                id={this.props.Id}
                className={this.GetOwnCssClass()}
            >
                {this.GetActionsCell()}
                {
                        this.props.Cells.map((cell) => {
                            return (
                                <Cell {...cell} key={cell.Id}/>
                            );
                        })
                    }
            </tr>
        );
    }

    /**
     * Generates the actions cell for the row.
     * 
     * @returns The actions cell component if actions are defined, otherwise null.
     */
    private GetActionsCell = () => {
        if (!this.props.Actions?.length) {
            return null;
        }

        return (
            <td className="GridActionsCell" data-contextmenu-trigger="">
                <IconButton
                    Id={this.props.Id + "ActionsIconButton"}
                    Name={this.props.Name + "ActionsIconButton"}
                    IconClass="icon-list2"
                    IconColor=""
                    IconSize={16}
                    Caption={""}
                    Events={new Map([[EnumEvent.Click, this.HandleActionsClick]])}
                />
                {this.state.MenuPosition && this.GetMenu(this.state.MenuPosition)}
            </td>
        );
    }

    /**
     * Generates the context menu for the row actions.
     * 
     * @param position The position where the menu should be displayed.
     * @returns The context menu component positioned at the specified coordinates.
     */
    private GetMenu = (position: { X: number, Y: number }) => {
        const items: Array<ContextMenuItemProps> = (this.props.Actions ?? []).map((action) => ({
            ...action,
            Id: `${this.props.Id}_${action.Id}`,
            OnClick: () => action.OnClick(this.props),
        }));

        return (
            <ContextMenu
                Id={this.props.Id + "ActionsMenu"}
                Name={this.props.Name + "ActionsMenu"}
                Items={items}
                X={position.X}
                Y={position.Y}
                OnClose={this.CloseMenu}
            />
        );
    }

    /**
     * Handles the click event on the actions icon button.
     * 
     * @param _props The component's props.
     * @param _state The component's state.
     * @param _eventData Additional event data.
     * @param e The mouse event.
     */
    private HandleActionsClick = (_props: unknown, _state: unknown, _eventData: unknown, e: React.MouseEvent<HTMLElement>) => {
        if (this.state.MenuPosition) {
            this.CloseMenu();
        } else {
            const rect = e.currentTarget.getBoundingClientRect();
            this.setState({ MenuPosition: { X: rect.left, Y: rect.bottom + 4 } });
        }
    }

    /**
     * Closes the actions menu.
     */
    private CloseMenu = () => {
        this.setState({ MenuPosition: undefined });
    }
}