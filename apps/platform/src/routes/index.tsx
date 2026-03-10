import { Button, Input } from "@notes/ui";
import { createFileRoute, useRouter } from "@tanstack/react-router";
import { useState } from "react";
import { api } from "#/utils/api";

export const Route = createFileRoute("/")({
	component: App,
	loader: async () => {
		const res = await api.notes.$get();
		const notes = await res.json();
		return notes;
	},
});

function App() {
	const router = useRouter();

	const notes = Route.useLoaderData();
	const [noteContent, setNoteContent] = useState("");
	async function handleCreateNote() {
		const res = await api.notes.$post({
			json: {
				content: noteContent,
			},
		});
		const data = await res.json();
		console.log(data);
		router.invalidate();
	}

	return (
		<div>
			<form>
				<Input onChange={(e) => setNoteContent(e.target.value)}></Input>
				<Button onClick={handleCreateNote}>save</Button>
			</form>
			<div>
				{notes.map((note) => {
					return <div key={note.id}>{note.content}</div>;
				})}
			</div>
		</div>
	);
}
