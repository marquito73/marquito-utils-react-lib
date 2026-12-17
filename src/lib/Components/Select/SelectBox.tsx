import React from "react";
import { EnumEvent } from "../../Enums";
import { Selector } from "../../Utils";
import { CheckRadioBox, CheckRadioBoxProps } from "./CheckRadioBox";
import "./css/SelectBox.scss";

export class SelectBox<Props extends CheckRadioBoxProps> 
extends CheckRadioBox<Props & CheckRadioBoxProps> {
    render() {
        this.AddCssClass("SelectBox-React");

        return (
            <div 
                id={this.GetOwnContainerId()} 
                {...this.props.Attributes}
                className={this.GetOwnCssClass()}
                onChange={this.OnCheck}
                onClick={this.HandleSelect}
            >
                <label>
                    {this.props.Caption}
                    <input 
                        id={this.props.Id} 
                        name={this.props.Name} 
                        type="radio" 
                        defaultValue={this.props.Value} 
                        defaultChecked={this.props.Selected}
                        className="hidden"
                    />
                </label>
            </div>
        );
    }

    private HandleSelect = (event: React.MouseEvent<HTMLDivElement>) => {
        // A select closes its list once a value is chosen
        new Selector(event.currentTarget).Closest(".ContentBoxOptions").RemoveClass("opened");

        this.ExecuteFunction(EnumEvent.Click)(event);
    }
}
