import * as React from "react";
import { Selector, StringBuilder, Utils } from "../../Utils";
import CSS from 'csstype';
import { EnumEvent } from "../../Enums";
import "./css/Component.scss"


/**
 * Main components properties
 * */
 export interface ComponentProps {
	/**
	 * Id of the component
	 */
	Id: string,
	/**
	 * Name of the component
	 */
	Name: string
	/**
	 * Css class of the component
	 */
	CssClass?: Set<string>,
	/**
	 * Attributes of the component
	 */
	Attributes?: Map<string, string>,
	/**
	 * Events of the component
	 */
	Events?: Map<EnumEvent, Function>
}

/**
 * Main components states
 * */
export interface ComponentState {

}

/**
 * Main component class
 * */
export abstract class Component<Props extends ComponentProps, State extends ComponentState>
	extends React.Component<Props & ComponentProps, State & ComponentState> {

	private internalCssClasses: Set<string> = new Set(this.props.CssClass ?? []);

	componentDidMount() {
        new Selector("html")
            .Trigger(EnumEvent.ComponentIsMounted, 
            {
                ID: this.props.Id,
				Type: this.constructor.name,
            });
	}

	componentWillUnmount() {
        new Selector("html")
            .Trigger(EnumEvent.ComponentWillUnmounted, 
            {
                ID: this.props.Id,
				Type: this.constructor.name,
            });
	}

	protected LogProperties = () => {
		console.table(this.props);
		console.table(this.state);
    }

	protected ExecuteFunction = (eventKey: EnumEvent, eventData?: object) => {
		return (nativeEvent?: unknown) => {
			const eventFunction: Function | undefined = this.props.Events?.get(eventKey);
			if (Utils.IsNotNull(eventFunction)) {
				eventFunction?.(this.props, this.state, eventData, nativeEvent);
			}
		}
	}

	protected GetOwnId = () => {
		return this.props.Id;
	}

	protected GetOwnContainerId = () => {
		return this.GetContainerId(this.props.Id);
	}

	protected GetContainerId = (id: string) => {
		return `${id}_cnt`;
	}
	
	protected GetConstructedAttributes = () => {
		const sbAttributes: StringBuilder = new StringBuilder(" ");

		this.props.Attributes?.forEach((value: string, key: string) => {
			sbAttributes.Append(this.GetConstructedAttribute(key, value));
		});

		return sbAttributes.ToString();
	}

	protected GetConstructedAttribute = (attributeName: string, attributeValue: string) => {
		return `${attributeName}="${attributeValue}"`;
	}

	protected GetOwnCssClass = () => {
		return this.GetCssClass(this.GetOwnCssClasses());
	}

	protected GetOwnCssClasses = (): Array<string> => {
		return Array.from(this.internalCssClasses);
	}

	protected HasCssClass = (cssClass: string): boolean => {
		return this.internalCssClasses.has(cssClass);
	}

	protected GetCssClass = (cssClass: Array<string>) => {
		const sbCssClass: StringBuilder = new StringBuilder(" ");

		cssClass?.forEach(sbCssClass.Append);

		return sbCssClass.ToString();
	}

	protected AddCssClass = (cssClass: string) => {
		const classAdded = !this.HasCssClass(cssClass);
		this.internalCssClasses.add(cssClass);
		return classAdded;
	}

	protected RemoveCssClass = (cssClass: string) => {
		return this.internalCssClasses.delete(cssClass);
	}

	protected GetOwnCssAttribute = () => {
		return this.GetCssAttribute(this.GetOwnCssClasses());
	}

	protected GetCssAttribute = (cssClass: Array<string>) => {
		const cssAttr: Map<string, string> = new Map();
		
		return cssAttr.set("className", this.GetCssClass(cssClass));
	}

	protected GetStyleImportant = (cssStyle: string) => {
		const sbStyle: StringBuilder = new StringBuilder(" ");

		sbStyle.Append(cssStyle).Append("!important");
		
		return sbStyle.ToString();
	}

	protected GetComponentSelector = () => {
		return new Selector(this.GetOwnId());
	}
}