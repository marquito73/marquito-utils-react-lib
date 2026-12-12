import React from "react";
import { CountryFlagListBox, CountryFlagListBoxProps } from "../../lib";

export const TestCountryFlagListBox = () => {

    const countryFlagListBoxProps: CountryFlagListBoxProps = {
        Id: "cboCountryFlagTest",
        Name: "cboCountryFlagTest",
        FilterCountries: ["US", "GB", "FR"],
        SelectedFlag: ""
    }

    return (
        <CountryFlagListBox {...countryFlagListBoxProps} />
    );
}