import { createPost, getPosts } from '@/app/services/servicePosts';
import { authOptions } from '@/config/auth';
import { handleServer } from '@/lib/serverHandling';
import { getServerSession } from 'next-auth';
import { NextRequest } from 'next/server';

export async function GET() {
	const postGet = await getPosts();
	return Response.json(postGet);
}

export async function POST(request: NextRequest) {
	const session = await getServerSession(authOptions);
	if (!session?.user?.id) {
		return Response.json(handleServer({ error: `Don't authenticated` }, 401));
	}
	const { title, description, img_name, img_data, published, view_p } =
		await request.json();

	if (!title || !description) {
		return handleServer<ErrorApi>(
			{ error: 'Bad Request', message: 'Is need a title and a description' },
			400,
		);
	}

	const postCreated = createPost(
		session.user.id,
		title,
		description,
		img_name,
		img_data,
		published,
		view_p,
	);
	return Response.json(postCreated);
}
