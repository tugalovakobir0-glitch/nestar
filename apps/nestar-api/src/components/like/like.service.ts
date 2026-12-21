import { BadRequestException, Injectable } from '@nestjs/common';
import { Like, MeLiked } from '../../libs/dto/like/like';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { LikeInput } from '../../libs/dto/like/like.input';
import { T } from '../../libs/types/common';
import { Message } from '../../libs/enums/common.enum';
import { exec } from 'child_process';

@Injectable()
export class LikeService {
	constructor(@InjectModel('Like') private readonly likeModel: Model<Like>) {}
	public async toggeLike(input: LikeInput): Promise<number> {
		const search: T = { memberId: input.memberId, likeRefId: input.likeRefId },
			exist = await this.likeModel.findOne(search).exec();
		let modefier = 1;
		if (exist) {
			await this.likeModel.findOneAndDelete(search).exec();
			modefier = -1;
		} else {
			try {
				await this.likeModel.create(input);
			} catch (err) {
				if (err instanceof Error) {
					console.log('Error,service.model:', err.message);
				}
				throw new BadRequestException(Message.CREATE_FAILED);
			}
		}
		console.log(`-- Like modefier: ${modefier} --`);
		return modefier;
	}
	public async checkLikeExistense(input: LikeInput): Promise<MeLiked[]> {
		const { likeRefId, memberId } = input;
		const result = await this.likeModel
			.findOne({
				memberId: memberId,
				likeRefId: likeRefId,
			})
			.exec();

		return result ? [{ memberId: memberId, likeRefId: likeRefId, myFavorite: true }] : [];
	}
}
