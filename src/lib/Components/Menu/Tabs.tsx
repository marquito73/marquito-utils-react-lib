import React from "react";

import "./css/Tabs.scss";
import { Button, ButtonProps } from "../Button";
import { EnumEvent } from "../../Enums";
import { Component, ComponentProps } from "../Component";
import { Tab, TabProps } from "./Tab";

export interface TabsProps extends ComponentProps {
    Tabs: Array<TabProps>
}

export class Tabs<Props extends TabsProps> extends Component<Props & TabsProps, {}> {
    constructor(props: Props & TabsProps) {
        super(props);

        this.AddCssClass("Tabs-React");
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
        let isFirst: boolean = true;

        return (
            this.props.Tabs.map((tabProps) => {
                if (isFirst) {
                    tabProps = {...tabProps, CssClass: new Set([...(tabProps.CssClass ?? []), "active"])};
                }
                isFirst = false;
                return this.GetTab(tabProps);
            })
        );
    }

    private GetTab = (tabProps: TabProps) => {
        return (
            <Tab {...tabProps} key={tabProps.Id}/>
        );
    }
}