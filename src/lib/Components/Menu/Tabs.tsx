import React from "react";

import "./css/Tabs.scss";
import { Component, ComponentProps } from "../Component";
import { Tab, TabProps } from "./Tab";

export interface TabsProps extends ComponentProps {
    Tabs: Array<TabProps>,
    /** 
     * Selects a tab initially and whenever this value changes; clicks can also change the selection. 
     */
    CurrentTabId?: string,
}

interface TabsState {
    activeTabId?: string,
    previousCurrentTabId?: string,
}

export class Tabs<Props extends TabsProps> extends Component<Props & TabsProps, TabsState> {
    constructor(props: Props & TabsProps) {
        super(props);

        this.state = {
            activeTabId: props.CurrentTabId || props.Tabs[0]?.Id,
            previousCurrentTabId: props.CurrentTabId,
        };
        this.AddCssClass("Tabs-React");
    }

    static getDerivedStateFromProps(props: TabsProps, state: TabsState): Partial<TabsState> | null {
        if (props.CurrentTabId !== state.previousCurrentTabId) {
            return {
                activeTabId: props.CurrentTabId || props.Tabs[0]?.Id,
                previousCurrentTabId: props.CurrentTabId,
            };
        }
        if (!props.CurrentTabId && state.activeTabId === undefined && props.Tabs.length > 0) {
            return { activeTabId: props.Tabs[0].Id };
        }
        return null;
    }

    render() {
        return (
            <nav
                id={this.GetOwnContainerId()}
                className={this.GetOwnCssClass()}
            >
                {this.GetTabs()}
            </nav>
        );
    }

    private GetTabs = () => {
        return (
            this.props.Tabs.map((tabProps) => {
                return this.GetTab({
                    ...tabProps,
                    IsActive: tabProps.Id === this.state.activeTabId,
                    Events: new Map(tabProps.Events),
                    OnClick: () => {
                        this.setState({ activeTabId: tabProps.Id });
                        tabProps.OnClick();
                    },
                });
            })
        );
    }

    private GetTab = (tabProps: TabProps) => {
        return (
            <Tab {...tabProps} key={tabProps.Id}/>
        );
    }
}