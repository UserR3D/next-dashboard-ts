import { prisma } from '@/config/prisma';

export async function getPosts() {
	const getPosts = await prisma.post.findMany({
		include: { author: { select: { name: true } }, img_data: true },
	});
	return getPosts;
}

export async function createPost(
	id: string,
	title: string,
	description: string,
	postMediaId: string,
	img_name?: string,
) {
	const postCreated = await prisma.post.create({
		data: {
			title,
			description,
			img_name,
			published: true,
			author: {
				connect: {
					id,
				},
			},
			img_data: {
				connect: {
					id: postMediaId,
				},
			},
		},
		include: {
			author: true,
			img_data: true,
		},
	});

	return postCreated;
}
