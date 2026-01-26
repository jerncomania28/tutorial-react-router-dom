
export default function WhoAreYou(props) {

	console.log("props", props);

	return (
		<h1> My Name Is {props.name}, I am student of {props.institution}</h1>
	);
}



