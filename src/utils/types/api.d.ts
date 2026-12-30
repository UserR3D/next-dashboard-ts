type UserNextApi = {
	id: string;
	name: string | null;
	email: string | null;
	password: string | null;
};

interface UserResponseApi extends UserNextApi {
	emailVerified: string | null;
	image: string | null;
	createdAt: Date;
	updatedAt: Date;
}

interface ErrorApi {
	error?: string;
	message?: string;
}

interface RouteParams {
	params: Promise<{ id: string }>;
}

type NullAble<T> = null | T;

interface ChatMessage {
	id: string;
	content: string;
	user: {
		name: string;
	};
	createdAt: string;
}

interface PostsGet {
	createdAt: Date;
	title: string;
	description: string;
	img_name: string | null;
	img_data: string | null;
	published: boolean;
	view_p: number;
}
