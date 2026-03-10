import type * as React from "react";

interface InputProps {
	onChange?: React.ChangeEventHandler<HTMLInputElement>;
}

export const Input = (props: InputProps) => {
	return (
		<input type="text" onChange={props.onChange} className="p-2 rounded-lg" />
	);
};
