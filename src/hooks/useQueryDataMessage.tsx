import React from 'react';
import { createClient } from '@/config/supabase/client';

const supabase = createClient();
export const useQueryData = () => {
	const [newMessages, setNewMessages] = React.useState<NullAble<ChatMessage[]>>(
		[],
	);
	React.useEffect(() => {
		let active = true;
		async function storedMessages() {
			const { data, error } = await supabase
				.from('message')
				.select('*, "user" (name, email)')
				.order('createdAt', { ascending: true });
			if (error) {
				console.error(error.message);
			}
			if (active) {
				setNewMessages(data ?? []);
			}
		}
		storedMessages();
		return () => {
			active = false;
		};
	}, []);

	async function handleDatabaseMessasge(content: string) {
		const response = await fetch('/api/messages/', {
			method: 'POST',
			body: JSON.stringify({
				content,
			}),
			headers: { 'Content-Type': 'application/json' },
		});
		return response;
	}
	return { newMessages, handleDatabaseMessasge };
};
