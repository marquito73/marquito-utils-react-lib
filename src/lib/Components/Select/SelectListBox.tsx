import { ContentBox, ContentBoxProps } from "./ContentBox";
import { EnumInputType } from "../../Enums";
import { Selector } from "../../Utils";
import { OptionProps } from "./Option";
import "./css/SelectListBox.scss";

export class SelectListBox<Props extends ContentBoxProps> 
extends ContentBox<Props & ContentBoxProps> {
    private selectedValue: string | undefined;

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

    protected override GetOptions = (): Array<OptionProps> => {
        const value = this.selectedValue !== undefined ? this.selectedValue : this.props.SelectedValue;
        const selectedIndex = this.selectedValue !== undefined || value !== ""
            ? this.props.Options.findIndex(option => option.Value === value)
            : this.props.Options.findIndex(option => option.Selected);

        return this.props.Options.map((option, index) => ({
            ...option,
            Name: `${this.props.Id}_select`,
            CheckType: EnumInputType.Select,
            Selected: index === selectedIndex
        }));
    }

    protected override SetInputValue(values: Array<string>, listBoxSelector: Selector) {
        this.selectedValue = values[0];
        super.SetInputValue(values, listBoxSelector);
    }

    protected override GetChangeEventData(values: Array<string>): object {
        return { Value: values[0] ?? "" };
    }

    public GetSelectedValue(): string {
        return this.GetOptions().find(option => option.Selected)?.Value ?? "";
    }
}
