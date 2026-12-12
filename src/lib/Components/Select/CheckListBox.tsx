import { ContentBox, ContentBoxProps } from "./ContentBox";

export class CheckListBox<Props extends ContentBoxProps> 
extends ContentBox<Props & ContentBoxProps> {
    render() {
        this.AddCssClass("CheckListBox-React");

        return (
            super.render()
        );
    }
}