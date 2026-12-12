import React from "react";
import { OptionProps } from "../../lib/Components/Select/Option";
import { CheckListBox } from "../../lib/Components/Select/CheckListBox";
import { ContentBoxProps } from "../../lib/Components/Select/ContentBox";
import { EnumInputType } from "../../lib";

export const TestCheckListBox = (selecteds: Array<boolean>, values: Array<string>, captions: Array<string>) => {

    const optionsProps: Array<OptionProps> = new Array();

    captions.forEach((caption, i) => {
        const optionProps: OptionProps = {
            Caption: caption,
            Selected: selecteds[i],
            Value: values[i],
            CheckType: EnumInputType.Check,
            Id: `optChkTest${i}`,
            Name: `optChkTest${i}`,
        }

        optionsProps.push(optionProps);
    });

    const checkListBoxProps: ContentBoxProps = {
        IsEditable: true,
        Options: optionsProps,
        SelectedValue: "",
        PlaceHolder: "Placeholder checklistbox",
        Id: "clbTest",
        Name: "clbTest",
    }

    return (
        <CheckListBox {...checkListBoxProps} />
    );
}