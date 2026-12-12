import React from "react";
import { TextArea, TextAreaProps } from "../../lib";

export const TestTextArea = (value: string, placeHolder: string) => {

    // Textbox
    const taProps: TextAreaProps = {
        Value: value,
        PlaceHolder: placeHolder,
        CanHorizontallyResize: false,
        CanVerticalResize: true,
        Id: "taTest",
        Name: "taTest",
    };

    return (
        <TextArea {...taProps}/>
    );
}