import React from "react";
import { CheckRadioBoxProps } from "./CheckRadioBox";
import { Option, OptionProps } from "./Option";
import { SelectBox } from "./SelectBox";

export class SelectOption<Props extends OptionProps> 
extends Option<Props & OptionProps> {
    protected override RenderOptionComponent(props: CheckRadioBoxProps): JSX.Element {
        props.Type = "radio";
        const component = (<SelectBox {...props}/>);
        return component;
    }
    render() {
        this.props.CssClass.push("SelectOption-React");

        return (
            super.render()
        );
    }
}
