import Post from '../models/Post.model.js';
import User from '../models/User.model.js';
import Comment from '../models/Comment.model.js';
import Company from '../models/Company.model.js';

const maskAnonymousAuthor = (post) => {
  if (post.isAnonymous && post.author) {
    post.author = { name: 'Anonymous', _id: null, avatar: null };
  }
};

export const getPosts = async (req, res, next) => {
  try {
    const { type, company, tag, college, batch, search, page = 1, limit = 10 } = req.query;
    const filter = {};

    if (type) filter.type = type;
    if (company) filter.company = company;
    if (tag) filter.tags = { $in: [tag.toLowerCase()] };
    if (college) filter.college = college;
    if (batch) filter.batch = Number(batch);
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const pageCount = Number(page);
    const limitCount = Number(limit);

    const posts = await Post.find(filter)
      .populate('company', 'name slug')
      .populate('author', 'name college batch avatar')
      .sort({ createdAt: -1 })
      .skip((pageCount - 1) * limitCount)
      .limit(limitCount)
      .lean();

    const total = await Post.countDocuments(filter);

    posts.forEach(maskAnonymousAuthor);

    res.status(200).json({
      success: true,
      data: {
        posts,
        total,
        currentPage: pageCount,
        totalPages: Math.ceil(total / limitCount)
      }
    });
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req, res, next) => {
  try {
    const { title, content, type, companyId, communityId, tags, batch, isAnonymous } = req.body;

    const parsedTags = tags ? (Array.isArray(tags) ? tags : tags.split(',').map(t => t.trim().toLowerCase())) : [];

    const post = new Post({
      title,
      content,
      type,
      author: req.user.id,
      company: companyId || undefined,
      community: communityId || undefined,
      tags: parsedTags,
      batch,
      college: req.user.college, // or fetch user's college
      isAnonymous: Boolean(isAnonymous)
    });

    await post.save();

    await User.findByIdAndUpdate(req.user.id, { $inc: { karma: 10 } });

    res.status(201).json({ success: true, data: post, message: 'Post created successfully' });
  } catch (error) {
    next(error);
  }
};

export const getPostById = async (req, res, next) => {
  try {
    const post = await Post.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
      .populate('company', 'name slug')
      .populate('author', 'name college batch avatar')
      .populate({
        path: 'comments',
        populate: {
          path: 'author',
          select: 'name avatar'
        }
      })
      .lean();

    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    maskAnonymousAuthor(post);
    if (post.comments) {
      post.comments.forEach(comment => {
        if (comment.isAnonymous && comment.author) {
          comment.author = { name: 'Anonymous', _id: null, avatar: null };
        }
      });
    }

    res.status(200).json({ success: true, data: post });
  } catch (error) {
    next(error);
  }
};

export const updatePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    Object.assign(post, req.body);
    await post.save();

    res.status(200).json({ success: true, data: post, message: 'Post updated' });
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    if (post.author.toString() !== req.user.id && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized' });
    }

    await post.deleteOne();
    await Comment.deleteMany({ post: post._id });

    res.status(200).json({ success: true, message: 'Post deleted' });
  } catch (error) {
    next(error);
  }
};

export const toggleUpvote = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const alreadyUpvoted = post.upvotes.includes(req.user.id);

    if (alreadyUpvoted) {
      post.upvotes.pull(req.user.id);
      post.upvoteCount -= 1;
      await User.findByIdAndUpdate(post.author, { $inc: { karma: -1 } });
    } else {
      post.upvotes.push(req.user.id);
      post.upvoteCount += 1;
      await User.findByIdAndUpdate(post.author, { $inc: { karma: 1 } });
    }

    await post.save();

    res.status(200).json({
      success: true,
      data: { upvoted: !alreadyUpvoted, upvoteCount: post.upvoteCount }
    });
  } catch (error) {
    next(error);
  }
};

export const addComment = async (req, res, next) => {
  try {
    const { content, parentCommentId, isAnonymous } = req.body;
    
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ success: false, message: 'Post not found' });
    }

    const comment = new Comment({
      content,
      author: req.user.id,
      post: post._id,
      parentComment: parentCommentId || null,
      isAnonymous: Boolean(isAnonymous)
    });

    await comment.save();

    post.comments.push(comment._id);
    await post.save();

    // +2 karma to post author
    if (post.author.toString() !== req.user.id) {
      await User.findByIdAndUpdate(post.author, { $inc: { karma: 2 } });
    }

    res.status(201).json({ success: true, data: comment, message: 'Comment added' });
  } catch (error) {
    next(error);
  }
};

export const getUserComments = async (req, res, next) => {
  try {
    const comments = await Comment.find({ author: req.user.id })
      .populate('post', 'title')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({ success: true, data: comments });
  } catch (error) {
    next(error);
  }
};

export const getUserPosts = async (req, res, next) => {
  try {
    const posts = await Post.find({ author: req.user.id })
      .populate('company', 'name slug')
      .populate('author', 'name college batch avatar')
      .sort({ createdAt: -1 })
      .lean();

    res.status(200).json({ success: true, data: { posts } });
  } catch (error) {
    next(error);
  }
};
