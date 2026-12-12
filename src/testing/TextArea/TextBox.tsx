import React from "react";
import { TextBoxProps, TextBox } from "../../lib";


export const TestTextBox = (value: string, placeHolder: string) => {

    // Textbox
    const txtProps: TextBoxProps = {
        Value: value,
        PlaceHolder: placeHolder,
        Id: "txtTest" + value,
        Name: "txtTest",
        Type: "text",
    };

    return (
        <TextBox {...txtProps}/>
    );
}