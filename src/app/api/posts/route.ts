import { createPost, getPosts } from '@/app/services/servicePosts';
import { serviceCloudPostFile } from '@/app/services/serviceCloud';
import { uploadFileImage } from '@/lib/uploaderCloud';
import { handleServer } from '@/lib/serverHandling';
import { authOptions } from '@/config/auth';
import { getServerSession } from 'next-auth';
import { NextRequest } from 'next/server';

export async function GET() {
	const postGet = await getPosts();
	return Response.json(postGet);
}

export async function POST(req: NextRequest) {
	const session = await getServerSession(authOptions);
	if (!session?.user?.id) {
		return Response.json(handleServer({ error: `Don't authenticated` }, 401));
	}
	const formData = await req.formData();
	const file = formData.get('image') as File;
	const bytes = await file.arrayBuffer();
	const buffer = Buffer.from(bytes);
	const upload = await uploadFileImage(buffer, 'image');
	const uploadFile = await serviceCloudPostFile(session, upload);

	const { title, description, img_name } = {
		title: formData.get('title'),
		description: formData.get('description'),
		img_name: formData.get('img_name'),
	};

	if (!title || !description) {
		return handleServer<ErrorApi>(
			{ error: 'Bad Request', message: 'Is need a title and a description' },
			400,
		);
	}

	const postCreated = await createPost(
		session.user.id,
		title.toString(),
		description.toString(),
		uploadFile.id,
		img_name?.toString(),
	);

	return Response.json(postCreated);
}
