import { UploadApiResponse } from 'cloudinary';
import cloudinary from '@/config/cloudinary';

export async function uploadFileImage(
	buffer: Buffer<ArrayBuffer>,
	type: 'image' | 'video' | 'raw' | 'auto' | undefined,
) {
	return await new Promise<UploadApiResponse>((resolve, reject) => {
		cloudinary.uploader
			.upload_stream(
				{ folder: 'users', resource_type: type },
				(error, uploadResult) => {
					if (error) {
						return reject(error);
					}
					return resolve(uploadResult!);
				},
			)
			.end(buffer);
	});
}

export async function deleteFileImage(public_id: string) {
	return await new Promise<UploadApiResponse>((resolve, reject) => {
		cloudinary.uploader.destroy(public_id, (result, error) => {
			if (error) {
				reject(error);
			}
			resolve(result);
		});
	});
}
