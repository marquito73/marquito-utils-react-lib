import React from "react";
import { OptionProps } from "../../lib/Components/Select/Option";
import { SelectListBox } from "../../lib/Components/Select/SelectListBox";
import { ContentBoxProps } from "../../lib/Components/Select/ContentBox";
import { EnumInputType } from "../../lib";

export const TestSelectListBox = (selecteds: Array<boolean>, values: Array<string>, captions: Array<string>) => {

    const optionsProps: Array<OptionProps> = new Array();

    captions.forEach((caption, i) => {
        const optionProps: OptionProps = {
            Caption: caption,
            Selected: selecteds[i],
            Value: values[i],
            CheckType: EnumInputType.Select,
            Id: `optSlTest${i}`,
            Name: `optSlTest`,
            CssClass: new Array(),
            Attributes: new Map(),
            Events: new Map()
        }

        optionsProps.push(optionProps);
    });

    const selectListBoxProps: ContentBoxProps = {
        IsEditable: true,
        Options: optionsProps,
        SelectedValue: "",
        PlaceHolder: "Placeholder selectlistbox",
        Id: "slbTest",
        Name: "slbTest",
        CssClass: new Array(),
        Attributes: new Map(),
        Events: new Map()
    }

    return (
        <SelectListBox {...selectListBoxProps} />
    );
}
