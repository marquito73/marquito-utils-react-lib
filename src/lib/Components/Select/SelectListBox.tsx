import { ContentBox, ContentBoxProps } from "./ContentBox";
import "./css/SelectListBox.scss";

export class SelectListBox<Props extends ContentBoxProps> 
extends ContentBox<Props & ContentBoxProps> {
    render() {
        this.AddCssClass("SelectListBox-React");

        return (
            super.render()
        );
    }

    // A select displays the caption of the chosen option, not its value
    protected override GetValuesSummary = (values: Array<string>) => {
        return values
            .map(value => this.props.Options.find(option => option.Value === value)?.Caption ?? value)
            .join(", ");
    }
}
