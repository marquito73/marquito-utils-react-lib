import React from "react";
import { FetchUtils, Selector, StringBuilder, Utils } from "../../Utils";
import { Component, ComponentProps, ComponentState } from "../Component";
import { Column, ColumnProps } from "./Column";
import { Row, RowProps, GridRowAction } from "./Row";
import "./css/Grid.scss";
import { CellProps } from "./Cell";
import { Label, LabelProps } from "../TextArea";

/**
 * Grid component for displaying tabular data with support for infinite scroll and row actions.
 */
export interface GridProps extends ComponentProps {
    /**
     * Number of rows to load each time when using infinite scroll.
     */
    RowsToLoadEachTime: number,
    /**
     * Whether to use infinite scroll for loading rows.
     */
    UseInfiniteScroll: boolean,
    /**
     * The root URL for fetching grid data via AJAX.
     */
    RootUrl: string,
    /**
     * The columns to display in the grid.
     */
    Columns: Array<ColumnProps>,
    /**
     * The rows to display in the grid.
     */
    Rows: Array<RowProps>,
    /**
     * Total number of rows available in the grid.
     */
    TotalOfRows: number,
    /**
     * Label to display for loaded rows.
     */
    LoadedLabel: string,
    /**
     * Actions of the frozen left column. The column is displayed only when at least one action is defined
     */
    RowActions?: Array<GridRowAction>
}

/**
 * State for the grid component, including whether AJAX is being used for data fetching.
 */
export interface GridState extends ComponentState {
    AjaxIsUsed: boolean,
}

/**
 * Grid component for displaying tabular data with support for infinite scroll and row actions.
 */
export class Grid<Props extends GridProps> extends Component<Props & GridProps, GridState> {
    constructor(props: Props & GridProps, state: Props & GridState) {
		super(props);

        this.AddCssClass("Grid-React");

        this.state = {
            AjaxIsUsed: false,
        };
    }

    render() {
        return (
            <div 
                id={this.GetOwnContainerId()}
				{...this.props.Attributes}
				className={this.GetOwnCssClass()}
            >
                <table 
                    id={this.GetOwnId()}
                    className="Grid">
                    {this.GetHeader()}
                    {this.GetBody()}
                </table>
                {this.GetFooter()}
            </div>
        );
    }

    private GetHeader = () => {
        return (
            <thead 
                id={this.GetContainerId(this.props.Id + "_header")}
                className="GridHeader"
            >
                <tr className="GridRow-React">
                    {this.props.RowActions?.length ? <th className="GridActionsColumn"/> : null}
                    {
                        this.props.Columns.map((column) => {
                            return (
                                <Column {...column} key={column.Id}/>
                            );
                        })
                    }
                </tr>
            </thead>
        );
    }

    private GetBody = () => {
        return (
            <tbody 
                id={this.GetContainerId(this.props.Id + "_body")}
                className="GridBody"
                onScroll={this.HandleScroll}
            >
                {
                    this.props.Rows.map((row) => {
                        return (
                            <Row {...row} Actions={this.props.RowActions} key={row.Id}/>
                        );
                    })
                }
            </tbody>
        );
    }

    private GetFooter = () => {
        const lblPaginationProps: LabelProps = {
            Text: `${this.props.Rows.length} / ${this.props.TotalOfRows} ${this.props.LoadedLabel}`,
            For: "",
            BoldText: false,
            TextColor: "",
            TextSize: 13,
            Id: this.props.Id + "PaginationLabel",
            Name: this.props.Name + "PaginationLabel",
            CssClass: new Set("GridPagination"),
            Attributes: new Map(),
            Events: new Map()
        }
        return (
            <div
                id={this.GetContainerId(this.props.Id + "_footer")}
                className="GridFooter"
            >
                <label id={this.GetContainerId(this.props.Id + "_emptyFooterLabel")}/>
                <Label {...lblPaginationProps}/>
            </div>
        );
    }

    private HandleScroll = (e: React.UIEvent<HTMLDivElement>) => {
        if (this.props.UseInfiniteScroll) {
            this.HandleInfiniteScroll(e);
        }
    }

    private HandleInfiniteScroll = (e: React.UIEvent<HTMLDivElement>) => {
        if (!this.state.AjaxIsUsed) {
            if ((e.currentTarget.scrollTop + e.currentTarget.offsetHeight) >= e.currentTarget.scrollHeight) {
                this.setState({AjaxIsUsed: true});
                try {
                    // TODO Repair infinite scroll with FetchUtils.PostData
                    // Call ajax of the grid for get next rows
                    /*FetchUtils.PostData(this.props.RootUrl, "Grid/AjxReactGrid", "getNextRows", undefined, {
                        _gridId: this.props.Id
                    }, new Array(), (gridData: any) => {
                        if (Utils.IsNotEmpty(gridData.MESSAGE)) {
                            throw new Error(gridData.MESSAGE);
                        } else {
                            let newRowsProps: Array<RowProps> = gridData.ROWS;
                            newRowsProps = newRowsProps.map((row) => {
                                row.CssClass = Utils.Nvl(row.CssClass);
                                row.Events = Utils.Nvl(row.Events);
                                row.Attributes = Utils.Nvl(row.Attributes);
                                row.Cells = Utils.Nvl(row.Cells).map((cell: CellProps) => {
                                    cell.CssClass = Utils.Nvl(cell.CssClass);
                                    cell.Events = Utils.Nvl(cell.Events);
                                    cell.Attributes = Utils.Nvl(cell.Attributes);
                                    return cell;
                                });
                                return row;
                            });
                            
                            if (Utils.IsNotEmpty(newRowsProps)) {
                                newRowsProps.forEach((rowProps) => {
                                    this.props.Rows.push(rowProps);
                                });
                                this.forceUpdate();
                            }
                        }
                    }, (error: any) => {
                        console.error(error);
                    });*/
                } catch (e) {
                    console.error(e);
                } finally {
                    this.setState({AjaxIsUsed: false});
                }
            }
        }
    }
}