import { prisma } from '@/config/prisma';

export async function getPosts() {
	const getPosts = await prisma.post.findMany();
	return getPosts;
}

export async function createPost(
	id: string,
	title: string,
	description: string,
	img_name?: string,
	img_data?: string,
	published?: boolean,
	view_p?: number,
) {
	const postCreated = await prisma.post.create({
		data: {
			authorId: id,
			title,
			description,
			img_name,
			img_data,
			published,
			view_p,
		},
	});
	console.log(postCreated);
}
