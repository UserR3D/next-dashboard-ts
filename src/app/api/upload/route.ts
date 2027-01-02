import { getServerSession } from 'next-auth';
import { serviceCloudProfile } from '../../services/serviceCloud';
import { authOptions } from '@/config/auth';
import { uploadFileImage } from '@/lib/uploaderCloud';
import { handleServer } from '@/lib/serverHandling';

const allowedTypes = [
	'image/png',
	'image/webp',
	'image/jpeg',
	'image/gif',
	'image/avif',
];

export async function POST(req: Request) {
	const session = await getServerSession(authOptions);

	if (!session?.user?.email) {
		return new Response('Unauthorized', { status: 401 });
	}

	const formData = await req.formData();
	const file = formData.get('image') as File;

	if (!allowedTypes.includes(file.type)) {
		return handleServer<ErrorApi>(
			{
				error: 'Bad Request',
				message: 'Only images are accepted',
			},
			400,
		);
	} else {
		const bytes = await file.arrayBuffer();
		const buffer = Buffer.from(bytes);

		const upload = await uploadFileImage(buffer, 'image');
		const serviceResponse = await serviceCloudProfile(session, upload);

		return Response.json({ url: upload.secure_url, api: serviceResponse });
	}
}
