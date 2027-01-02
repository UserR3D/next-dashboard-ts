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

interface PostsGet<T> {
	id: string;
	title: string;
	createdAt: Date;
	img_name: string | null;
	img_data: T;
	img_dataId: string | null;
	description: string;
	published: boolean;
	view_p: number;
	authorId: string;
	author: { name: string };
}

interface ImgData {
	id: string;
	publicId: string;
	format: string;
	userId: string;
	url: string;
	thumbnailUrl: string;
	duration: string | null;
	version: number;
}
