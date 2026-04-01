import { Injectable, NotFoundException } from '@nestjs/common';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { Post } from './entities/post.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import sanitizeHtml from 'sanitize-html';
import { unlink } from 'fs/promises';
import { join } from 'path';

function toBoolean(value: unknown): boolean {
  if (typeof value === 'boolean') {
    return value;
  }
  if (typeof value === 'string') {
    return value === 'true';
  }
  return false;
}

async function removeUploadedImage(imageUrl?: string): Promise<void> {
  if (!imageUrl || !imageUrl.startsWith('/uploads/')) {
    return;
  }
  const filePath = join(process.cwd(), imageUrl.slice(1));
  try {
    await unlink(filePath);
  } catch {
    // 파일이 이미 없거나 접근할 수 없어도 업데이트 흐름은 유지
  }
}
@Injectable()
export class PostService {
  constructor(
    @InjectRepository(Post)
    private readonly postRepository: Repository<Post>,
  ) {}
  async create(createPostDto: CreatePostDto, imageUrl?: string) {
    const post = this.postRepository.create({
      ...createPostDto,
      imageUrl: imageUrl,
      published: toBoolean(createPostDto.published),
      // 콘텐츠 정제
      content: sanitizeHtml(createPostDto.content, {
        // 허용된 태그
        allowedTags: sanitizeHtml.defaults.allowedTags.concat([
          'img',
          'h1',
          'h2',
          'h3',
        ]),
        // 허용된 속성
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          a: ['href', 'name', 'target', 'rel'],
          img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
        },
        // 허용된 스킴
        allowedSchemes: ['http', 'https', 'mailto'],
      }),
    });
    return await this.postRepository.save(post);
  }

  async findAll() {
    return await this.postRepository.find();
  }

  findOne(id: number) {
    const post = this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    return post;
  }

  async update(
    id: number,
    updatePostDto: UpdatePostDto = {},
    imageUrl?: string,
  ) {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    const payload: UpdatePostDto = { ...updatePostDto };
    const previousImageUrl = post.imageUrl;
    if (typeof imageUrl === 'string') {
      payload.imageUrl = imageUrl;
    }
    if (payload.published !== undefined) {
      payload.published = toBoolean(payload.published);
    }
    // 콘텐츠 정제
    if (typeof payload.content === 'string') {
      payload.content = sanitizeHtml(payload.content, {
        allowedTags: sanitizeHtml.defaults.allowedTags.concat([
          'img',
          'h1',
          'h2',
          'h3',
        ]),
        allowedAttributes: {
          ...sanitizeHtml.defaults.allowedAttributes,
          a: ['href', 'name', 'target', 'rel'],
          img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
        },
        allowedSchemes: ['http', 'https', 'mailto'],
      });
    }
    // 게시글 업데이트
    await this.postRepository.update(id, {
      ...payload,
    });
    if (typeof imageUrl === 'string' && previousImageUrl !== imageUrl) {
      await removeUploadedImage(previousImageUrl);
    }
    return await this.postRepository.findOne({ where: { id } });
  }

  async remove(id: number) {
    const post = await this.postRepository.findOne({ where: { id } });
    if (!post) {
      throw new NotFoundException('Post not found');
    }
    await this.postRepository.delete(id);
    await removeUploadedImage(post.imageUrl);
    return { message: 'Post deleted successfully' };
  }

  async findTags() {
    const rows = await this.postRepository.find({ select: ['tag'] });

    const tagCounts = rows.reduce<Record<string, number>>((acc, row) => {
      console.log(row.tag, acc);
      acc[row.tag] = (acc[row.tag] ?? 0) + 1;
      return acc;
    }, {});

    return Object.entries(tagCounts).map(([tag, count]) => ({
      name: tag,
      count,
    }));
  }
}
