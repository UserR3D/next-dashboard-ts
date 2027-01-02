import { prisma } from '@/config/prisma';
import { deleteFileImage } from '@/lib/uploaderCloud';
import { UploadApiResponse } from 'cloudinary';
import { Session } from 'next-auth';

export async function serviceCloudProfile(
	session: Session,
	upload: UploadApiResponse,
) {
	const user = await prisma.user.findUniqueOrThrow({
		where: { id: session.user.id },
		include: { customImage: true },
	});
	const publicId = user.customImage?.publicId;
	if (publicId) {
		deleteFileImage(publicId);
	}
	await prisma.image.upsert({
		where: { userId: user.id },
		update: {
			publicId: upload.public_id,
			url: upload.secure_url,
			format: upload.format,
			version: upload.version,
		},
		create: {
			publicId: upload.public_id,
			url: upload.secure_url,
			format: upload.format,
			version: upload.version,
			userId: user.id,
		},
	});
}

export async function serviceCloudPostFile(
	session: Session,
	upload: UploadApiResponse,
) {
	const user = await prisma.user.findUniqueOrThrow({
		where: { id: session.user.id },
	});
	return await prisma.postMedia.create({
		data: {
			publicId: upload.public_id,
			url: upload.secure_url,
			format: upload.format,
			version: upload.version,
			thumbnailUrl: upload.url,
			duration: upload.duration,
			userId: user.id,
		},
	});
}
